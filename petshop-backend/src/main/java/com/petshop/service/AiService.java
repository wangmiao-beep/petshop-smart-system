package com.petshop.service;

import com.petshop.entity.*;
import com.petshop.mapper.*;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 智能服务：基于宠物档案、历史订单与商品标签的个性化推荐，
 * 以及基于知识库的养宠问答。评分与理由均由真实数据计算，不写死结果。
 */
@Service
public class AiService {
    private final ProductMapper productMapper;
    private final ServiceMapper serviceMapper;
    private final PetMapper petMapper;
    private final CareKnowledgeMapper knowledgeMapper;
    private final AiLogMapper aiLogMapper;
    private final OrderMapper orderMapper;

    public AiService(ProductMapper productMapper, ServiceMapper serviceMapper, PetMapper petMapper,
                     CareKnowledgeMapper knowledgeMapper, AiLogMapper aiLogMapper, OrderMapper orderMapper) {
        this.productMapper = productMapper;
        this.serviceMapper = serviceMapper;
        this.petMapper = petMapper;
        this.knowledgeMapper = knowledgeMapper;
        this.aiLogMapper = aiLogMapper;
        this.orderMapper = orderMapper;
    }

    public List<Map<String, Object>> recommend(Long userId, Long petId, String scene) {
        Pet pet = resolvePet(userId, petId);
        Set<String> historyTags = historyTags(userId);
        Map<String, Object> params = new HashMap<>();
        params.put("categoryId", "");
        params.put("petType", "");
        params.put("keyword", "");
        params.put("sort", "sales");
        List<Product> products = productMapper.list(params);
        List<ServiceItem> services = serviceMapper.list(params);

        List<Scored> scored = new ArrayList<>();
        boolean onlyService = "SERVICE".equals(scene);
        boolean onlyProduct = "PRODUCT".equals(scene);
        if (!onlyService) {
            for (Product p : products) scored.add(scoreProduct(p, pet, historyTags));
        }
        if (!onlyProduct) {
            for (ServiceItem s : services) scored.add(scoreService(s, pet, historyTags));
        }
        return scored.stream()
                .filter(s -> s.score > 0)
                .sorted(Comparator.comparingInt(Scored::getScore).reversed())
                .limit(6)
                .map(Scored::toMap)
                .collect(Collectors.toList());
    }

    private Scored scoreProduct(Product p, Pet pet, Set<String> historyTags) {
        int score = 0;
        List<String> reasons = new ArrayList<>();
        Set<String> tags = splitTags(p.tags);
        if (pet != null) {
            String typeName = "CAT".equals(pet.petType) ? "猫咪" : "DOG".equals(pet.petType) ? "狗狗" : "宠物";
            if (p.petType != null && (p.petType.equals(pet.petType) || "ALL".equals(p.petType))) {
                score += 24;
                reasons.add("适合" + typeName);
            }
            if ("长毛".equals(pet.coat) || "卷毛".equals(pet.coat)) {
                if (tags.contains("长毛") || tags.contains("护毛") || tags.contains("梳子") || tags.contains("去浮毛")) {
                    score += 22;
                    reasons.add("匹配" + pet.coat + "毛发护理");
                }
            }
            if (pet.ageMonths != null && pet.ageMonths < 12
                    && (tags.contains("幼犬") || tags.contains("温和") || tags.contains("低敏"))) {
                score += 18;
                reasons.add("适合幼宠温和护理");
            }
        }
        for (String tag : tags) {
            if (historyTags.contains(tag)) {
                score += 12;
                reasons.add("与近期选购的" + tag + "相关");
                break;
            }
        }
        if (p.sales != null && p.sales >= 200) {
            score += 8;
            reasons.add("近期选购较多");
        }
        if (p.stock != null && p.stock <= 20) {
            score += 3;
            reasons.add("库存较少");
        }
        return new Scored("PRODUCT", p.id, p.name, p.subtitle, p.price, p.image, score,
                reasons.isEmpty() ? "根据当前浏览场景推荐" : String.join("，", reasons));
    }

    private Scored scoreService(ServiceItem s, Pet pet, Set<String> historyTags) {
        int score = 0;
        List<String> reasons = new ArrayList<>();
        Set<String> tags = splitTags(s.tags);
        if (pet != null) {
            String typeName = "CAT".equals(pet.petType) ? "猫咪" : "DOG".equals(pet.petType) ? "狗狗" : "宠物";
            if (s.petType != null && (s.petType.equals(pet.petType) || "ALL".equals(s.petType))) {
                score += 24;
                reasons.add("适合" + typeName);
            }
            if (("长毛".equals(pet.coat) || "卷毛".equals(pet.coat))
                    && (tags.contains("长毛") || tags.contains("护毛") || tags.contains("去浮毛"))) {
                score += 20;
                reasons.add("匹配" + pet.coat + "护理需求");
            }
            if (pet.ageMonths != null && pet.ageMonths < 12
                    && (tags.contains("幼犬") || tags.contains("温和"))) {
                score += 16;
                reasons.add("适合幼宠首次体验");
            }
        }
        for (String tag : tags) {
            if (historyTags.contains(tag)) {
                score += 10;
                reasons.add("与_history_" + tag + "相关");
                break;
            }
        }
        String reason = String.join("，", reasons).replace("与_history_", "与你选购过的");
        if (reasons.isEmpty()) reason = "根据门店服务排序推荐";
        return new Scored("SERVICE", s.id, s.name, s.subtitle, s.price, s.image, score, reason);
    }

    public Map<String, Object> consult(Long userId, Long petId, String question) {
        Pet pet = resolvePet(userId, petId);
        CareKnowledge best = null;
        int bestScore = 0;
        List<String> matched = new ArrayList<>();
        for (CareKnowledge k : knowledgeMapper.listAll()) {
            int hits = 0;
            for (String kw : k.keywords.split("[,，、]")) {
                String key = kw.trim();
                if (!key.isEmpty() && question.contains(key)) {
                    hits++;
                    matched.add(key);
                }
            }
            int score = hits * 10 + (k.priority == null ? 0 : k.priority);
            if (score > bestScore) {
                bestScore = score;
                best = k;
            }
        }
        Map<String, Object> result = new LinkedHashMap<>();
        if (best == null) {
            result.put("answer", "这个问题我暂时没有找到可靠的护理资料。可以换个说法，或从下方常见问题里选择。");
            result.put("matched", matched);
            result.put("related", null);
            result.put("suggestions", suggestions());
        } else {
            StringBuilder answer = new StringBuilder(best.answer);
            if (pet != null) {
                answer.append("\n结合").append(pet.name).append("的情况（")
                        .append(pet.breed).append("，").append(pet.ageMonths).append(" 月龄，")
                        .append(pet.coat).append("）")
                        .append("长毛".equals(pet.coat) || "卷毛".equals(pet.coat)
                                ? "，建议把梳毛频率提高到每天一次。"
                                : "，按常规频率护理即可。");
            }
            result.put("answer", answer.toString());
            result.put("matched", matched);
            result.put("related", related(best));
            result.put("suggestions", suggestions());
        }
        AiLog log = new AiLog();
        log.userId = userId;
        log.question = question;
        log.intent = best == null ? "未匹配" : best.question;
        log.answer = String.valueOf(result.get("answer"));
        if (best != null) {
            log.relatedType = best.relatedType;
            log.relatedId = best.relatedId;
        }
        aiLogMapper.insert(log);
        return result;
    }

    public List<String> suggestions() {
        return List.of("猫咪掉毛严重怎么办？", "幼犬可以洗澡吗？", "长毛猫如何减少打结？", "猫咪指甲多久剪一次？");
    }

    private Map<String, Object> related(CareKnowledge k) {
        if (k.relatedId == null || k.relatedId <= 0) return null;
        Map<String, Object> item = new LinkedHashMap<>();
        item.put("type", k.relatedType);
        item.put("id", k.relatedId);
        if ("PRODUCT".equals(k.relatedType)) {
            Product p = productMapper.findById(k.relatedId);
            if (p == null) return null;
            item.put("name", p.name);
            item.put("subtitle", p.subtitle);
            item.put("price", p.price);
            item.put("image", p.image);
        } else if ("SERVICE".equals(k.relatedType)) {
            ServiceItem s = serviceMapper.findById(k.relatedId);
            if (s == null) return null;
            item.put("name", s.name);
            item.put("subtitle", s.subtitle);
            item.put("price", s.price);
            item.put("image", s.image);
        }
        return item;
    }

    private Pet resolvePet(Long userId, Long petId) {
        if (petId != null) {
            Pet p = petMapper.findById(petId);
            if (p != null && p.ownerId.equals(userId)) return p;
        }
        List<Pet> pets = petMapper.listByOwner(userId);
        return pets.isEmpty() ? null : pets.get(0);
    }

    private Set<String> historyTags(Long userId) {
        Set<String> tags = new HashSet<>();
        List<Long> ids = new ArrayList<>();
        for (Order o : orderMapper.listByUser(userId)) {
            for (OrderItem i : orderMapper.findItems(o.orderNo)) ids.add(i.productId);
        }
        if (ids.isEmpty()) return tags;
        for (Product p : productMapper.findByIds(ids)) tags.addAll(splitTags(p.tags));
        return tags;
    }

    private Set<String> splitTags(String tags) {
        if (tags == null || tags.isBlank()) return Collections.emptySet();
        return Arrays.stream(tags.split("[,，、]"))
                .map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toSet());
    }

    private static class Scored {
        private final String type;
        private final Long id;
        private final String name;
        private final String subtitle;
        private final java.math.BigDecimal price;
        private final String image;
        private final int score;
        private final String reason;

        Scored(String type, Long id, String name, String subtitle, java.math.BigDecimal price,
               String image, int score, String reason) {
            this.type = type; this.id = id; this.name = name; this.subtitle = subtitle;
            this.price = price; this.image = image; this.score = score; this.reason = reason;
        }
        int getScore() { return score; }
        Map<String, Object> toMap() {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("type", type); m.put("id", id); m.put("name", name); m.put("subtitle", subtitle);
            m.put("price", price); m.put("image", image); m.put("score", score); m.put("reason", reason);
            return m;
        }
    }
}
