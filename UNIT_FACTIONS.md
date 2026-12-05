# PROJECT 5 유닛 분류 규칙

모든 게임 캐릭터는 다음 세 소속 중 하나를 가집니다.

- `ally`: 플레이어가 배치하고 강화하는 아군. 현재 `knight`, `archer`, `mage`.
- `enemy`: 웨이브를 통해 본진을 공격하는 적군. 현재 `goblin`(기본 고블린).
- `npc`: 상호작용 등 비전투 역할을 가진 중립 캐릭터. 현재 없음.

고유한 `unitId`(예: `goblin`)와 `faction`(예: `enemy`)을 별도로 유지합니다.
유닛 정의는 `public/unit-catalog.js`에서 관리합니다. 웨이브 생성 적군은
`server.js`에서 `unitId:'goblin'`으로 생성합니다.

## 원본 이미지 배치 규칙

새로운 캐릭터의 리소스는 소속을 포함하는 경로를 사용합니다.

```text
public/assets/
  ally/
    knight/
      0-0-0/
        idle.png
        move.png
        attack.png
        stun.png
        down.png
  enemy/
    goblin/
      idle.png
      move.png
      attack.png
      stun.png
      down.png
  npc/
    (캐릭터 추가 시 생성)
```

동일 캐릭터 업그레이드 형태는 `0-0-0`, `1-0-0` 같은 별도 폴더를 사용할 수 있습니다.
기존 기사 원본 35개는 **이동하지 않았으며** `public/battle-sim/assets/`에 그대로 보존합니다.

**중요:** 고블린 원본 이미지 파일은 아직 저장소에 없습니다.
현재 `public/game.js`에서 캔버스로 그린 임시 도형을 사용합니다.
승인된 고블린 이미지를 업로드한 후 실제 스프라이트 로딩에 연결해야 합니다.
따라서 위 이미지 경로는 *예정된 배치 구조*이지 현재 실재하는 파일 목록이 아닙니다.

현재 메인 게임은 위 분류 체계를 적용한 초기 단계입니다.
`battle-sim/`은 기존 기사 7종 테스트를 유지하며 변경하지 않았습니다.
