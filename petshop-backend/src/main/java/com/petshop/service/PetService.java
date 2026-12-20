package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.dto.PetCreateDTO;
import com.petshop.entity.Pet;
import com.petshop.mapper.PetMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
public class PetService {
    private final PetMapper mapper;

    public PetService(PetMapper mapper) {
        this.mapper = mapper;
    }

    public List<Pet> list(Long ownerId) {
        return mapper.listByOwner(ownerId);
    }

    public Pet find(Long id) {
        Pet pet = mapper.findById(id);
        if (pet == null) throw new BusinessException(404, "宠物档案不存在");
        return pet;
    }

    public Pet create(Long ownerId, PetCreateDTO dto) {
        Pet pet = new Pet();
        pet.ownerId = ownerId;
        pet.name = dto.name;
        pet.breed = dto.breed;
        pet.petType = dto.petType;
        pet.ageMonths = dto.ageMonths;
        pet.gender = dto.gender == null ? "未知" : dto.gender;
        pet.coat = dto.coat == null ? "短毛" : dto.coat;
        pet.weightKg = dto.weightKg == null ? BigDecimal.ZERO : BigDecimal.valueOf(dto.weightKg);
        pet.avatar = dto.avatar == null || dto.avatar.isBlank()
                ? ("CAT".equals(dto.petType) ? "/assets/cat_sticker_light.png" : "/assets/dog_sticker.png")
                : dto.avatar;
        pet.notes = dto.notes == null ? "" : dto.notes;
        mapper.insert(pet);
        return pet;
    }

    /** 基于宠物档案生成护理计划，规则来自真实字段，不是写死文案 */
    public Map<String, Object> carePlan(Long petId, Long ownerId) {
        Pet pet = find(petId);
        if (!pet.ownerId.equals(ownerId)) throw new BusinessException(403, "无权查看该档案");
        List<Map<String, Object>> steps = new ArrayList<>();
        boolean young = pet.ageMonths != null && pet.ageMonths < 12;
        boolean longCoat = "长毛".equals(pet.coat) || "卷毛".equals(pet.coat);
        boolean cat = "CAT".equals(pet.petType);

        steps.add(step("梳毛", longCoat ? "每天 1 次，顺着毛流梳理，打结处不要硬扯" : "每周 2 至 3 次", "减少浮毛与打结"));
        steps.add(step("洗护", young ? "满 3 个月后可洗，水温 38℃ 左右，每 2 周 1 次" : "每 1 至 2 周 1 次，洗后彻底吹干", "保护皮肤屏障"));
        steps.add(step(cat ? "耳道与指甲" : "口腔与耳道", cat ? "每 2 至 3 周修剪指甲，定期检查耳道" : "每周检查口腔异味与耳道清洁", "日常护理"));
        if (longCoat) steps.add(step("护毛", "洗护后使用护毛素，可预约深层护毛服务", "保持毛发柔顺"));

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("pet", pet);
        result.put("summary", pet.name + "（" + pet.breed + "，" + pet.ageMonths + " 月龄，" + pet.coat + "）的护理计划");
        result.put("steps", steps);
        return result;
    }

    private Map<String, Object> step(String title, String detail, String reason) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("title", title);
        m.put("detail", detail);
        m.put("reason", reason);
        return m;
    }
}
