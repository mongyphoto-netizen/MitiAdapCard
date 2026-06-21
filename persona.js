// persona.js - Logic for Rubric Evaluation and Persona Generation

const leaderPersonas = {
    'Risk-informed Leader': {
        th: 'ผู้นำที่ใช้ข้อมูลและความเสี่ยงเป็นฐาน',
        desc: 'ใช้ข้อมูลและความเสี่ยงเป็นฐานในการตัดสินใจ'
    },
    'Preventive Leader': {
        th: 'ผู้นำเชิงป้องกัน',
        desc: 'เน้นป้องกันก่อนเกิดปัญหา เช่น กติกา ผังเมือง เตือนภัย'
    },
    'Community-centered Leader': {
        th: 'ผู้นำที่ยึดชุมชนเป็นศูนย์กลาง',
        desc: 'ให้ความสำคัญกับชุมชน กลุ่มเปราะบาง และการมีส่วนร่วม'
    },
    'System Governance Leader': {
        th: 'ผู้นำเชิงระบบและธรรมาภิบาล',
        desc: 'มองเรื่องหน่วยงาน งบประมาณ กฎระเบียบ และกลไกบริหาร'
    },
    'Emergency Response Leader': {
        th: 'ผู้นำสายตอบสนองเหตุฉุกเฉิน',
        desc: 'เน้นการตอบสนองฉุกเฉิน ศูนย์พักพิง สุขภาพ และความปลอดภัย'
    }
};

const personaCardMap = {
    'Risk-informed Leader': ['m7', 'a1', 'a9', 'a12', 'h2', 'h8'],
    'Preventive Leader': ['m1', 'm4', 'm6', 'm11', 'a2', 'a5', 'a6', 'u1', 'u6'],
    'Community-centered Leader': ['a4', 'a7', 'a8', 'a11', 'a14', 'm3', 'm5'],
    'System Governance Leader': ['m9', 'm10', 'm11', 'a12', 'a13', 'u3'],
    'Emergency Response Leader': ['a1', 'a3', 'a4', 'a7', 'a9', 'u4']
};

const criteriaLabels = [
    'เข้าใจภัยและความเสี่ยง',
    'สมดุล Mitigation / Adaptation',
    'คิดเชิงระบบเมือง',
    'คำนึงถึงประชาชนและกลุ่มเปราะบาง',
    'ใช้ข้อมูล กติกา และงบประมาณ',
    'นำไปปฏิบัติได้จริง'
];

function generatePersonaAnalysis(selectedCards) {
    const cardIds = selectedCards.map(c => c.id);
    
    // 1. Calculate Rubric Scores (1-4)
    let scores = [0, 0, 0, 0, 0, 0];
    let remarks = ['', '', '', '', '', ''];
    
    // C1: เข้าใจภัยและความเสี่ยง
    if (cardIds.includes('h8')) {
        scores[0] = 4;
        remarks[0] = 'มองเห็นความเชื่อมโยงของภัยหลายประเภทได้ดีเยี่ยม';
    } else {
        scores[0] = 3;
        remarks[0] = 'เข้าใจภัยหลักและอธิบายผลกระทบต่อเมืองได้ชัดเจน';
    }
    
    // C2: สมดุล Mitigation / Adaptation
    // Since game forces 2 Mit and 2 Adap:
    scores[1] = 4;
    remarks[1] = 'เลือกทั้งมาตรการลดต้นเหตุและมาตรการปรับตัวได้อย่างสมดุล';
    
    // C3: คิดเชิงระบบเมือง
    const systemCards = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'm10', 'h8'];
    const hasSystem = cardIds.filter(id => systemCards.includes(id)).length;
    if (hasSystem >= 2) {
        scores[2] = 4;
        remarks[2] = 'เชื่อมโยงภัยกับระบบเมืองและกลไกบริหารได้เป็นอย่างดี';
    } else {
        scores[2] = 3;
        remarks[2] = 'เห็นความสัมพันธ์ระหว่างภัยกับระบบเมืองบางระบบได้ชัดเจน';
    }
    
    // C4: ประชาชนและกลุ่มเปราะบาง
    const peopleCards = ['a11', 'a14', 'a4', 'a7', 'a8', 'u4', 'u6', 'm5', 'a3'];
    const hasPeople = cardIds.filter(id => peopleCards.includes(id)).length;
    if (hasPeople >= 2) {
        scores[3] = 4;
        remarks[3] = 'คำนึงถึงผู้ได้รับผลกระทบสูงสุดและกลุ่มเปราะบางอย่างชัดเจน';
    } else if (hasPeople === 1) {
        scores[3] = 3;
        remarks[3] = 'เห็นความสำคัญของประชาชนและกลุ่มเปราะบางดี';
    } else {
        scores[3] = 2;
        remarks[3] = 'ควรเพิ่มมุมมองด้านความเหลื่อมล้ำและผลกระทบต่อคน';
    }
    
    // C5: ใช้ข้อมูล กติกา งบประมาณ
    const govCards = ['m1', 'm6', 'm7', 'm9', 'm11', 'a12', 'a13'];
    const hasGov = cardIds.filter(id => govCards.includes(id)).length;
    if (hasGov >= 2) {
        scores[4] = 4;
        remarks[4] = 'ประยุกต์ใช้ข้อมูล งบประมาณ กฎระเบียบได้อย่างเป็นระบบ';
    } else if (hasGov === 1) {
        scores[4] = 3;
        remarks[4] = 'เห็นความสำคัญของข้อมูลหรือกติกา แต่สามารถเพิ่มความลึกซึ้งได้อีก';
    } else {
        scores[4] = 2;
        remarks[4] = 'ควรเพิ่มการเชื่อมโยงกับงบประมาณหรือการบริหารจัดการเมือง';
    }
    
    // C6: นำไปปฏิบัติได้จริง (Speed average from selectedCards)
    let spdTotal = 0;
    selectedCards.forEach(c => { if(c.scores && c.scores.spd) spdTotal += c.scores.spd });
    let spdAvg = spdTotal / selectedCards.length;
    if (spdAvg >= 3.5) {
        scores[5] = 4;
        remarks[5] = 'มีมาตรการที่ปฏิบัติได้รวดเร็ว ชัดเจนเรื่องผลลัพธ์';
    } else if (spdAvg >= 2.5) {
        scores[5] = 3;
        remarks[5] = 'มีแนวทางปฏิบัติที่ดี แต่บางมาตรการอาจต้องใช้เวลาบูรณาการ';
    } else {
        scores[5] = 2;
        remarks[5] = 'เป็นแนวคิดภาพใหญ่ที่ดี แต่ควรเสริมวิธีลงมือทำในระยะสั้น';
    }
    
    const totalScore = scores.reduce((a, b) => a + b, 0);
    
    // 2. Determine Persona
    let personaCounts = {
        'Risk-informed Leader': 0,
        'Preventive Leader': 0,
        'Community-centered Leader': 0,
        'System Governance Leader': 0,
        'Emergency Response Leader': 0
    };
    
    selectedCards.forEach(c => {
        for (let p in personaCardMap) {
            if (personaCardMap[p].includes(c.id)) {
                personaCounts[p]++;
            }
        }
    });
    
    let dominantPersona = 'Preventive Leader';
    let maxCount = -1;
    for (let p in personaCounts) {
        if (personaCounts[p] > maxCount) {
            maxCount = personaCounts[p];
            dominantPersona = p;
        }
    }
    
    // Determine tier
    let tier = '';
    if (totalScore >= 21) tier = 'ผู้นำเชิงระบบ พร้อมขับเคลื่อนแผน climate resilience';
    else if (totalScore >= 16) tier = 'เข้าใจดี มีศักยภาพสูง ควรเสริมเครื่องมือเชิงปฏิบัติ';
    else if (totalScore >= 11) tier = 'เข้าใจบางส่วน ควรเสริมการคิดเชื่อมโยงและการออกแบบมาตรการ';
    else tier = 'ยังมองภัยแบบแยกส่วน ควรเริ่มจากพื้นฐานเรื่องภัยและระบบเมือง';
    
    // 3. Generate Qualitative Text
    const overview = `จากการเลือกชุดการ์ดนี้ คุณเป็นคนที่${totalScore >= 18 ? 'มีความคิดเชิงระบบสูง มองการรับมือภัยไม่แยกส่วน' : 'มุ่งเน้นการแก้ปัญหาหน้างานเป็นหลัก'} ให้ความสำคัญกับ ${leaderPersonas[dominantPersona].desc}`;
    
    const cardInsights = selectedCards.map(c => `<li><strong>[${c.type}] ${c.th}:</strong> ${c.desc.split('\n')[0]}</li>`).join('');
    
    // Weaknesses / Recommended Training based on missing criteria
    let weaknesses = [];
    let trainings = [];
    let recCards = [];
    
    if (scores[3] <= 2) {
        weaknesses.push('อาจยังขาดมิติของการดูแลกลุ่มเปราะบางและความเหลื่อมล้ำทางสังคม');
        trainings.push('Equity-based Adaptation และการดูแลกลุ่มเปราะบาง');
        recCards.push('[a11] ความเป็นธรรม', '[a14] ปรับตัวคำนึงความเป็นธรรม');
    }
    if (scores[4] <= 2) {
        weaknesses.push('อาจยังขาดการเชื่อมโยงกับงบประมาณ กติกา และกลไกของหน่วยงานรัฐ');
        trainings.push('Risk-informed Budgeting และ Regulatory Impact Assessment');
        recCards.push('[m7] ใช้ข้อมูลแทนความรู้สึก', '[a12] งบประมาณบนฐานความเสี่ยง');
    }
    if (scores[5] <= 2) {
        weaknesses.push('มีมิติเชิงนโยบายสูง แต่อาจขาดเครื่องมือภาคปฏิบัติที่ตอบสนองได้รวดเร็ว');
        trainings.push('Emergency Health System & Incident Command System');
        recCards.push('[a1] เตือนล่วงหน้า', '[a8] พลังชุมชน');
    }
    if (scores[2] <= 2) {
        weaknesses.push('อาจมองภัยเป็นเหตุการณ์เดี่ยวๆ ควรเพิ่มมิติการเชื่อมโยงกับระบบเมือง');
        trainings.push('การบริหารความเสี่ยงภัยซ้อนภัยเชิงระบบ');
        recCards.push('[h8] ภัยซ้อนภัย', '[m10] การบูรณาการหน่วยงาน');
    }
    
    if (weaknesses.length === 0) weaknesses.push('คุณมีจุดแข็งที่สมดุลมากในเกือบทุกมิติ');
    if (trainings.length === 0) trainings.push('การนำแผนยุทธศาสตร์ไปประยุกต์ใช้จริงในบริบทพื้นที่');
    if (recCards.length === 0) recCards.push('สามารถศึกษาการ์ดทั้งหมดเพื่อต่อยอดความรู้ได้');
    
    return {
        scores,
        remarks,
        totalScore,
        tier,
        dominantPersona,
        personaDetails: leaderPersonas[dominantPersona],
        overview,
        cardInsights,
        weaknesses,
        trainings,
        recCards
    };
}
