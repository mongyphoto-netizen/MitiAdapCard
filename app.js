const cardsData = [
  // Hazards
  { type: 'Hazard', id: 'h1', name: 'Urban Flooding', th: 'น้ำท่วมจากโครงสร้างเมือง', scores: { sus: 3, spd: 4, inn: 2, int: 3 }, img: 'ภัย/3.jpg', desc: 'การ์ดนี้สะท้อนปัญหาน้ำท่วมในเมืองที่เกิดจากการขยายตัวของพื้นที่ก่อสร้าง ระบบระบายน้ำที่ไม่เพียงพอ และพื้นที่ซึมน้ำตามธรรมชาติที่ลดลง\nเมื่อฝนตกหนัก น้ำฝนจะไหลบ่าอย่างรวดเร็วและสะสมในพื้นที่ต่ำ ทำให้เกิดน้ำท่วมขัง การจราจรติดขัด และความเสียหายต่อชีวิตประจำวัน\nการรับมือจึงต้องมองทั้งระบบระบายน้ำ ผังเมือง พื้นที่สีเขียว และการจัดการน้ำฝนในระดับชุมชนควบคู่กัน' },
  { type: 'Hazard', id: 'h2', name: 'Extreme Rainfall', th: 'ฝนหนักระยะสั้น', scores: { sus: 2, spd: 4, inn: 2, int: 2 }, img: 'ภัย/1.jpg', desc: 'การ์ดนี้หมายถึงฝนตกหนักในช่วงเวลาสั้น ๆ จนเกินขีดความสามารถของระบบระบายน้ำและโครงสร้างพื้นฐานเดิม\nฝนลักษณะนี้มักเกิดขึ้นรวดเร็วและสร้างผลกระทบฉับพลัน เช่น น้ำท่วมฉับพลัน ดินถล่ม การเดินทางหยุดชะงัก และความเสียหายต่อทรัพย์สิน\nการเตรียมพร้อมจึงควรใช้ข้อมูลพยากรณ์ ระบบเตือนภัย แผนรับมือพื้นที่เสี่ยง และการสื่อสารกับประชาชนอย่างทันท่วงที' },
  { type: 'Hazard', id: 'h3', name: 'Extreme Heat', th: 'Urban Heat Island', scores: { sus: 3, spd: 3, inn: 3, int: 3 }, img: 'ภัย/2.jpg', desc: 'การ์ดนี้อธิบายปัญหาความร้อนสะสมในเมือง หรือ Urban Heat Island ซึ่งเกิดจากอาคารหนาแน่น พื้นคอนกรีต ถนนลาดยาง และพื้นที่สีเขียวน้อย\nความร้อนส่งผลต่อสุขภาพ การใช้พลังงาน และคุณภาพชีวิตของประชาชน โดยเฉพาะผู้สูงอายุ เด็ก ผู้ป่วย และผู้ทำงานกลางแจ้ง\nการลดความร้อนเมืองจึงต้องอาศัยร่มเงา พื้นที่สีเขียว วัสดุสะท้อนความร้อน การออกแบบอาคาร และแผนดูแลสุขภาพประชาชน' },
  { type: 'Hazard', id: 'h4', name: 'PM2.5 / Air Pollution', th: 'มลพิษจากขนส่งและพลังงาน', scores: { sus: 4, spd: 2, inn: 3, int: 4 }, img: 'ภัย/4.jpg', desc: 'การ์ดนี้สะท้อนปัญหามลพิษทางอากาศ โดยเฉพาะฝุ่น PM2.5 ที่เกิดจากการขนส่ง การใช้พลังงาน การเผาในที่โล่ง อุตสาหกรรม และกิจกรรมในเมือง\nฝุ่นขนาดเล็กสามารถเข้าสู่ระบบทางเดินหายใจและกระแสเลือด ส่งผลต่อสุขภาพทั้งในระยะสั้นและระยะยาว\nการแก้ไขจึงต้องทำทั้งการลดแหล่งกำเนิดมลพิษ การติดตามคุณภาพอากาศ การแจ้งเตือนประชาชน และการดูแลกลุ่มเสี่ยงอย่างต่อเนื่อง' },
  { type: 'Hazard', id: 'h5', name: 'Urban Drought', th: 'น้ำขาดในเมือง', scores: { sus: 4, spd: 2, inn: 3, int: 4 }, img: 'ภัย/6.jpg', desc: 'การ์ดนี้หมายถึงภาวะขาดแคลนน้ำในเมือง ซึ่งอาจเกิดจากฝนทิ้งช่วง ความต้องการใช้น้ำสูง การจัดเก็บน้ำไม่เพียงพอ และการบริหารน้ำที่ไม่สมดุล\nเมื่อเมืองขาดน้ำ ผลกระทบจะเกิดขึ้นทั้งต่อครัวเรือน ธุรกิจ สุขอนามัย พื้นที่สีเขียว และบริการสาธารณะ\nการรับมือจึงต้องเน้นการสำรองน้ำ การใช้น้ำอย่างมีประสิทธิภาพ การนำน้ำกลับมาใช้ซ้ำ และการวางแผนความมั่นคงด้านน้ำของเมือง' },
  { type: 'Hazard', id: 'h6', name: 'Sea Level Rise', th: 'น้ำทะเลหนุน', scores: { sus: 5, spd: 1, inn: 4, int: 5 }, img: 'ภัย/5.jpg', desc: 'การ์ดนี้สะท้อนภัยจากระดับน้ำทะเลที่สูงขึ้น ซึ่งส่งผลต่อพื้นที่ชายฝั่ง ปากแม่น้ำ พื้นที่ลุ่มต่ำ และระบบน้ำจืด\nผลกระทบสำคัญ ได้แก่ น้ำทะเลหนุน น้ำเค็มรุก การกัดเซาะชายฝั่ง น้ำท่วมถาวร และความเสี่ยงต่อโครงสร้างพื้นฐานริมทะเล\nการรับมือจำเป็นต้องผสมผสานทั้งการป้องกันชายฝั่ง การฟื้นฟูระบบนิเวศชายฝั่ง การควบคุมการใช้ที่ดิน และการวางแผนถอยร่นในบางพื้นที่' },
  { type: 'Hazard', id: 'h7', name: 'Health Risk', th: 'โรคจากสภาพอากาศ', scores: { sus: 4, spd: 3, inn: 3, int: 5 }, img: 'ภัย/7.jpg', desc: 'การ์ดนี้หมายถึงความเสี่ยงด้านสุขภาพที่เกิดจากสภาพภูมิอากาศเปลี่ยนแปลง เช่น โรคลมร้อน โรคทางเดินหายใจ โรคจากยุงพาหะ และผลกระทบจากภัยพิบัติ\nภัยภูมิอากาศทำให้ประชาชนบางกลุ่มได้รับผลกระทบมากกว่าคนทั่วไป โดยเฉพาะผู้สูงอายุ เด็ก ผู้ป่วยเรื้อรัง และผู้มีรายได้น้อย\nการรับมือจึงต้องเชื่อมโยงข้อมูลภูมิอากาศ ระบบสาธารณสุข การเฝ้าระวังโรค และการดูแลกลุ่มเปราะบางในระดับพื้นที่' },
  { type: 'Hazard', id: 'h8', name: 'Compound Risks', th: 'ภัยซ้อนภัย', scores: { sus: 5, spd: 2, inn: 5, int: 5 }, img: 'ภัย/8.jpg', desc: 'การ์ดนี้หมายถึงภัยซ้อนภัย หรือความเสี่ยงหลายประเภทที่เกิดขึ้นพร้อมกันและส่งผลกระทบต่อกันเป็นลูกโซ่\nตัวอย่างเช่น ฝนตกหนักร่วมกับน้ำทะเลหนุน คลื่นความร้อนร่วมกับไฟฟ้าดับ หรือ PM2.5 ร่วมกับโรคทางเดินหายใจ\nการ์ดนี้ชวนให้มองความเสี่ยงแบบเป็นระบบ เพราะการรับมือภัยเดี่ยวอาจไม่เพียงพอเมื่อเมืองต้องเผชิญเหตุการณ์หลายอย่างพร้อมกัน' },

  // Mitigations
  { type: 'Mitigation', id: 'm1', name: 'Risk-informed Urban Planning', th: 'ผังเมืองบนฐานความเสี่ยง', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'Mitigation/9.jpg', desc: 'การ์ดนี้หมายถึงการวางผังเมืองโดยใช้ข้อมูลความเสี่ยงเป็นฐาน เช่น พื้นที่น้ำท่วม พื้นที่ร้อนจัด พื้นที่เสี่ยงภัย และพื้นที่ของกลุ่มเปราะบาง\nการวางแผนลักษณะนี้ช่วยป้องกันไม่ให้เมืองสร้างความเสี่ยงใหม่ เช่น การขยายตัวในพื้นที่น้ำท่วมซ้ำซากหรือพื้นที่ขาดโครงสร้างพื้นฐาน\nหัวใจสำคัญคือการนำข้อมูลภูมิอากาศและความเสี่ยงเข้าสู่การตัดสินใจด้านผังเมือง ที่อยู่อาศัย ระบบขนส่ง และการลงทุนสาธารณะ' },
  { type: 'Mitigation', id: 'm2', name: 'Clean Energy Transition', th: 'ลดต้นเหตุคาร์บอน', scores: { sus: 5, spd: 2, inn: 5, int: 5 }, img: 'Mitigation/10.jpg', desc: 'การ์ดนี้สะท้อนการเปลี่ยนผ่านจากพลังงานฟอสซิลไปสู่พลังงานสะอาด เช่น พลังงานแสงอาทิตย์ พลังงานลม ชีวมวล และระบบไฟฟ้าคาร์บอนต่ำ\nการเปลี่ยนผ่านพลังงานช่วยลดการปล่อยก๊าซเรือนกระจก ลดมลพิษทางอากาศ และเพิ่มความมั่นคงด้านพลังงานของเมือง\nอย่างไรก็ตาม การเปลี่ยนผ่านต้องคำนึงถึงความเป็นธรรม ต้นทุน การเข้าถึงพลังงาน และผลกระทบต่อกลุ่มอาชีพที่เกี่ยวข้องกับระบบพลังงานเดิม' },
  { type: 'Mitigation', id: 'm3', name: 'Sustainable Transport', th: 'ลดรถ ลดมลพิษ', scores: { sus: 4, spd: 3, inn: 4, int: 4 }, img: 'Mitigation/11.jpg', desc: 'การ์ดนี้หมายถึงระบบขนส่งที่ลดการพึ่งพารถยนต์ส่วนบุคคลและลดการปล่อยมลพิษ เช่น ขนส่งสาธารณะ ทางเดินเท้า จักรยาน และยานยนต์ไฟฟ้า\nระบบขนส่งที่ยั่งยืนช่วยลดคาร์บอน ลดฝุ่น ลดความแออัด และทำให้ประชาชนเข้าถึงบริการเมืองได้อย่างเท่าเทียมมากขึ้น\nการพัฒนาต้องเชื่อมโยงผังเมือง พฤติกรรมการเดินทาง โครงสร้างพื้นฐาน และการออกแบบถนนที่ปลอดภัยสำหรับทุกคน' },
  { type: 'Mitigation', id: 'm4', name: 'Nature-based Solutions', th: 'โครงสร้างสีเขียว', scores: { sus: 5, spd: 3, inn: 4, int: 5 }, img: 'Mitigation/12.jpg', desc: 'การ์ดนี้หมายถึงการใช้ธรรมชาติช่วยแก้ปัญหาเมือง เช่น พื้นที่สีเขียว ป่าเมือง พื้นที่ชุ่มน้ำ แก้มลิง คลองธรรมชาติ และสวนสาธารณะ\nแนวทางนี้ให้ประโยชน์หลายด้านพร้อมกัน ทั้งลดน้ำท่วม ลดความร้อน เพิ่มคุณภาพอากาศ ฟื้นฟูระบบนิเวศ และสร้างพื้นที่พักผ่อนของประชาชน\nการ์ดนี้ชี้ให้เห็นว่าเมืองไม่จำเป็นต้องพึ่งพาโครงสร้างแข็งเพียงอย่างเดียว แต่สามารถใช้ธรรมชาติเป็นส่วนหนึ่งของโครงสร้างพื้นฐานได้' },
  { type: 'Mitigation', id: 'm5', name: 'Green Procurement', th: 'อำนาจจัดซื้อภาครัฐ', scores: { sus: 4, spd: 4, inn: 3, int: 4 }, img: 'Mitigation/13.jpg', desc: 'การ์ดนี้สะท้อนบทบาทของการจัดซื้อจัดจ้างที่เป็นมิตรต่อสิ่งแวดล้อม เช่น การเลือกวัสดุประหยัดพลังงาน สินค้าคาร์บอนต่ำ และบริการที่ลดของเสีย\nภาครัฐและองค์กรขนาดใหญ่สามารถใช้กำลังซื้อเป็นเครื่องมือเปลี่ยนตลาดและสนับสนุนผู้ประกอบการสีเขียว\nการ์ดนี้ช่วยให้เห็นว่าการลดผลกระทบต่อสภาพภูมิอากาศไม่ได้เกิดจากโครงการใหญ่เท่านั้น แต่เริ่มได้จากวิธีเลือกซื้อและใช้ทรัพยากรในชีวิตประจำวันขององค์กร' },
  { type: 'Mitigation', id: 'm6', name: 'Building Codes & Regulation', th: 'กติกาหยุดความเสี่ยง', scores: { sus: 4, spd: 3, inn: 3, int: 4 }, img: 'Mitigation/14.jpg', desc: 'การ์ดนี้หมายถึงมาตรฐานอาคารและกฎระเบียบที่ช่วยให้สิ่งปลูกสร้างปลอดภัย ประหยัดพลังงาน และรับมือกับสภาพภูมิอากาศที่เปลี่ยนไป\nอาคารที่ออกแบบไม่เหมาะสมอาจเพิ่มความร้อน ใช้พลังงานมาก หรือเสี่ยงต่อภัยน้ำท่วม ลมแรง และคลื่นความร้อน\nการมีกติกาที่ดีจึงช่วยป้องกันความเสี่ยงตั้งแต่ต้นทาง และทำให้เมืองพัฒนาไปในทิศทางที่ปลอดภัยและยั่งยืนมากขึ้น' },
  { type: 'Mitigation', id: 'm7', name: 'Data-driven Decision Making', th: 'ใช้ข้อมูลแทนความรู้สึก', scores: { sus: 5, spd: 4, inn: 5, int: 5 }, img: 'Mitigation/15.jpg', desc: 'การ์ดนี้หมายถึงการใช้ข้อมูลจริงเพื่อประกอบการตัดสินใจ เช่น แผนที่เสี่ยงภัย ข้อมูลฝน ระดับน้ำ คุณภาพอากาศ อุณหภูมิ และข้อมูลประชากรเปราะบาง\nการใช้ข้อมูลช่วยให้การวางแผนแม่นยำขึ้น ลดการตัดสินใจจากความรู้สึก และทำให้การจัดสรรทรัพยากรตรงกับปัญหาจริง\nการ์ดนี้เป็นหัวใจของการบริหารเมืองยุคใหม่ เพราะข้อมูลสามารถเชื่อมการเตือนภัย การวางแผน งบประมาณ และการสื่อสารกับประชาชนเข้าด้วยกัน' },
  { type: 'Mitigation', id: 'm8', name: 'Energy Efficiency', th: 'ลดภาระระบบ', scores: { sus: 4, spd: 4, inn: 3, int: 3 }, img: 'Mitigation/16.jpg', desc: 'การ์ดนี้หมายถึงการใช้พลังงานให้น้อยลงแต่ได้ประโยชน์เท่าเดิมหรือมากขึ้น เช่น อาคารประหยัดพลังงาน เครื่องใช้ไฟฟ้าประสิทธิภาพสูง และระบบจัดการพลังงาน\nการเพิ่มประสิทธิภาพพลังงานช่วยลดค่าใช้จ่าย ลดความต้องการไฟฟ้าสูงสุด และลดการปล่อยก๊าซเรือนกระจก\nมาตรการนี้มักเริ่มได้จากการปรับปรุงสิ่งที่มีอยู่แล้ว เช่น เปลี่ยนอุปกรณ์ ปรับพฤติกรรม และบริหารการใช้พลังงานอย่างเป็นระบบ' },
  { type: 'Mitigation', id: 'm9', name: 'Climate Finance & Investment', th: 'กลไกการเงิน', scores: { sus: 5, spd: 2, inn: 5, int: 5 }, img: 'Mitigation/17.jpg', desc: 'การ์ดนี้หมายถึงกลไกการเงินที่สนับสนุนโครงการด้านภูมิอากาศ เช่น กองทุนภูมิอากาศ พันธบัตรสีเขียว สินเชื่อสีเขียว และการลงทุนในโครงสร้างพื้นฐานที่ยืดหยุ่น\nเงินทุนเป็นปัจจัยสำคัญที่ทำให้แนวคิดด้านการลดคาร์บอนและการปรับตัวเกิดขึ้นจริงในระดับเมือง\nการออกแบบกลไกการเงินต้องคำนึงถึงความโปร่งใส ผลลัพธ์ที่ตรวจสอบได้ และการเข้าถึงของพื้นที่หรือชุมชนที่มีทรัพยากรจำกัด' },
  { type: 'Mitigation', id: 'm10', name: 'Institutional Coordination', th: 'การบูรณาการหน่วยงาน', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'Mitigation/18.jpg', desc: 'การ์ดนี้หมายถึงการประสานงานระหว่างหน่วยงานต่าง ๆ เพื่อให้การทำงานด้านภูมิอากาศไม่แยกส่วนหรือซ้ำซ้อน\nปัญหาภูมิอากาศหนึ่งเรื่องมักเกี่ยวข้องกับหลายหน่วยงาน เช่น โยธา สาธารณสุข สิ่งแวดล้อม ป้องกันภัย การคลัง และชุมชน\nการมีกลไกประสานงานที่ดีช่วยให้ข้อมูล งบประมาณ แผนงาน และการปฏิบัติในพื้นที่เดินไปในทิศทางเดียวกัน' },
  { type: 'Mitigation', id: 'm11', name: 'Regulatory Reform', th: 'การปรับปรุงกฎระเบียบ', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'Mitigation/19.jpg', desc: 'การ์ดนี้หมายถึงการปรับปรุงกฎหมาย ระเบียบ หรือข้อบังคับให้สอดคล้องกับความเสี่ยงภูมิอากาศและการพัฒนาเมืองยุคใหม่\nกฎระเบียบบางอย่างอาจทำให้การแก้ปัญหาล่าช้า หรือไม่เอื้อต่อการใช้พลังงานสะอาด พื้นที่สีเขียว ระบบน้ำ หรือการป้องกันความเสี่ยง\nการปฏิรูปกฎระเบียบจึงเป็นเครื่องมือสำคัญในการปลดล็อกการเปลี่ยนแปลง และป้องกันการสร้างความเสี่ยงเชิงโครงสร้างในอนาคต' },

  // Adaptations
  { type: 'Adaptation', id: 'a1', name: 'Early Warning System', th: 'เตือนล่วงหน้า', scores: { sus: 3, spd: 5, inn: 3, int: 2 }, img: 'Adaptation/20.jpg', desc: 'การ์ดนี้หมายถึงระบบติดตามสถานการณ์และแจ้งเตือนภัยล่วงหน้า เช่น ฝนตกหนัก น้ำท่วม คลื่นความร้อน พายุ หรือคุณภาพอากาศอันตราย\nระบบเตือนภัยที่ดีช่วยให้ประชาชน หน่วยงาน และชุมชนมีเวลาเตรียมตัว ลดความสูญเสีย และตอบสนองต่อเหตุการณ์ได้เร็วขึ้น\nอย่างไรก็ตาม การเตือนภัยจะมีประสิทธิภาพก็ต่อเมื่อข้อมูลแม่นยำ สื่อสารเข้าใจง่าย และเชื่อมกับแผนอพยพหรือการช่วยเหลือจริงในพื้นที่' },
  { type: 'Adaptation', id: 'a2', name: 'Sponge City / NBS', th: 'เมืองดูดซับน้ำ', scores: { sus: 5, spd: 3, inn: 4, int: 5 }, img: 'Adaptation/21.jpg', desc: 'การ์ดนี้หมายถึงแนวคิดเมืองฟองน้ำที่ออกแบบให้เมืองดูดซับ กักเก็บ ชะลอ และระบายน้ำฝนอย่างเป็นธรรมชาติ\nตัวอย่างมาตรการ ได้แก่ พื้นที่สีเขียว พื้นซึมน้ำ บ่อหน่วงน้ำ คลองเปิด สวนรับน้ำ และพื้นที่ชุ่มน้ำในเมือง\nแนวคิดนี้ช่วยให้เมืองอยู่กับน้ำได้ดีขึ้น ลดน้ำท่วมขัง และเปลี่ยนน้ำฝนจากปัญหาให้กลายเป็นทรัพยากรของเมือง' },
  { type: 'Adaptation', id: 'a3', name: 'Heat Action Plan', th: 'ปกป้องสุขภาพ', scores: { sus: 4, spd: 4, inn: 3, int: 4 }, img: 'Adaptation/22.jpg', desc: 'การ์ดนี้หมายถึงแผนรับมือคลื่นความร้อนอย่างเป็นระบบ เช่น การแจ้งเตือน การดูแลกลุ่มเสี่ยง การเตรียมหน่วยแพทย์ และการปรับเวลาทำกิจกรรมกลางแจ้ง\nความร้อนจัดอาจทำให้เกิดโรคลมร้อน ภาวะขาดน้ำ และเพิ่มความเสี่ยงต่อผู้สูงอายุ เด็ก ผู้ป่วย และแรงงานกลางแจ้ง\nแผนรับมือความร้อนจึงต้องเชื่อมโยงข้อมูลอากาศ ระบบสาธารณสุข หน่วยงานท้องถิ่น และชุมชนให้พร้อมปฏิบัติร่วมกัน' },
  { type: 'Adaptation', id: 'a4', name: 'Cooling Centers', th: 'พื้นที่หลบร้อน', scores: { sus: 2, spd: 5, inn: 2, int: 2 }, img: 'Adaptation/23.jpg', desc: 'การ์ดนี้หมายถึงพื้นที่ปลอดภัยสำหรับหลบร้อน เช่น ศูนย์ชุมชน โรงเรียน วัด อาคารสาธารณะ หรือสถานที่ที่มีระบบระบายอากาศและน้ำดื่มเพียงพอ\nพื้นที่เหล่านี้มีความสำคัญมากในช่วงคลื่นความร้อน โดยเฉพาะสำหรับผู้สูงอายุ คนไร้บ้าน ผู้มีรายได้น้อย และผู้ที่อยู่อาศัยในบ้านที่ร้อนจัด\nการจัด Cooling Centers ควรมีข้อมูลสถานที่ชัดเจน การเดินทางเข้าถึงง่าย และระบบดูแลผู้ใช้บริการอย่างเหมาะสม' },
  { type: 'Adaptation', id: 'a5', name: 'Drainage Upgrade', th: 'เพิ่มศักยภาพระบบ', scores: { sus: 3, spd: 4, inn: 2, int: 2 }, img: 'Adaptation/24.jpg', desc: 'การ์ดนี้หมายถึงการปรับปรุงระบบระบายน้ำของเมือง เช่น ขยายท่อระบายน้ำ ขุดลอกคลอง เพิ่มเครื่องสูบน้ำ และปรับการบริหารน้ำฝน\nมาตรการนี้ช่วยลดน้ำท่วมขังในจุดเสี่ยงและทำให้เมืองรับมือกับฝนตกหนักได้ดีขึ้น\nอย่างไรก็ตาม การปรับปรุงระบบระบายน้ำควรทำร่วมกับการเพิ่มพื้นที่ซึมน้ำ การจัดการขยะในท่อระบายน้ำ และการควบคุมการใช้ที่ดิน' },
  { type: 'Adaptation', id: 'a6', name: 'Coastal Protection', th: 'รับมือทะเลหนุน', scores: { sus: 4, spd: 2, inn: 3, int: 4 }, img: 'Adaptation/25.jpg', desc: 'การ์ดนี้หมายถึงมาตรการป้องกันพื้นที่ชายฝั่งจากน้ำทะเลหนุน คลื่นพายุ การกัดเซาะ และน้ำเค็มรุก\nแนวทางป้องกันอาจมีทั้งโครงสร้างแข็ง เช่น เขื่อนกันคลื่น และโครงสร้างธรรมชาติ เช่น ป่าชายเลน แนวปะการัง หรือพื้นที่ชุ่มน้ำชายฝั่ง\nการตัดสินใจเลือกมาตรการต้องพิจารณาทั้งความปลอดภัย ระบบนิเวศ วิถีชีวิตชุมชนชายฝั่ง และผลกระทบระยะยาวต่อพื้นที่ข้างเคียง' },
  { type: 'Adaptation', id: 'a7', name: 'Emergency Shelters', th: 'ความปลอดภัยพื้นฐาน', scores: { sus: 2, spd: 5, inn: 2, int: 2 }, img: 'Adaptation/26.jpg', desc: 'การ์ดนี้หมายถึงศูนย์พักพิงและพื้นที่ปลอดภัยสำหรับรองรับประชาชนในช่วงเกิดภัยพิบัติ เช่น น้ำท่วม พายุ ไฟป่า หรือคลื่นความร้อน\nศูนย์พักพิงที่ดีควรมีความปลอดภัย เข้าถึงง่าย มีน้ำ อาหาร สุขอนามัย พื้นที่สำหรับกลุ่มเปราะบาง และระบบลงทะเบียนผู้ประสบภัย\nการ์ดนี้ชี้ให้เห็นว่าการเตรียมสถานที่และระบบดูแลคนในภาวะฉุกเฉินเป็นพื้นฐานสำคัญของเมืองที่พร้อมรับมือภัย' },
  { type: 'Adaptation', id: 'a8', name: 'Community Preparedness', th: 'พลังชุมชน', scores: { sus: 4, spd: 3, inn: 3, int: 4 }, img: 'Adaptation/27.jpg', desc: 'การ์ดนี้หมายถึงความพร้อมของชุมชนในการรับมือภัย เช่น การรู้จุดเสี่ยง เส้นทางอพยพ จุดปลอดภัย เบอร์ติดต่อฉุกเฉิน และการช่วยเหลือกันในพื้นที่\nชุมชนเป็นด่านแรกที่เผชิญเหตุการณ์จริง ก่อนที่ความช่วยเหลือจากภายนอกจะเดินทางมาถึง\nการเตรียมพร้อมจึงควรเน้นการซ้อมแผน การสร้างอาสาสมัคร การสื่อสารภายในชุมชน และการดูแลผู้ที่ช่วยเหลือตัวเองได้น้อย' },
  { type: 'Adaptation', id: 'a9', name: 'Health Surveillance', th: 'เฝ้าระวังโรค', scores: { sus: 4, spd: 3, inn: 4, int: 5 }, img: 'Adaptation/28.jpg', desc: 'การ์ดนี้หมายถึงระบบเฝ้าระวังโรคและผลกระทบสุขภาพที่เกี่ยวข้องกับภูมิอากาศ เช่น โรคจากความร้อน โรคทางเดินหายใจ โรคจากยุง และโรคที่มากับน้ำท่วม\nการเฝ้าระวังช่วยให้หน่วยงานสาธารณสุขมองเห็นแนวโน้มความเสี่ยงล่วงหน้า และวางแผนป้องกันก่อนเกิดการระบาดหรือผลกระทบรุนแรง\nระบบนี้ควรเชื่อมข้อมูลสุขภาพ ข้อมูลสิ่งแวดล้อม ข้อมูลภูมิอากาศ และการสื่อสารความเสี่ยงกับประชาชนอย่างต่อเนื่อง' },
  { type: 'Adaptation', id: 'a10', name: 'Integrated Water Security', th: 'ความมั่นคงด้านน้ำ', scores: { sus: 5, spd: 2, inn: 4, int: 4 }, img: 'Adaptation/29.jpg', desc: 'การ์ดนี้หมายถึงความมั่นคงด้านน้ำของเมือง ทั้งน้ำประปา น้ำฝน น้ำใต้ดิน น้ำเสีย การนำน้ำกลับมาใช้ใหม่ และการจัดสรรน้ำอย่างเป็นธรรม\nเมืองที่มีความมั่นคงด้านน้ำจะสามารถรับมือได้ทั้งภัยแล้ง น้ำท่วม และความต้องการใช้น้ำที่เพิ่มขึ้น\nการจัดการน้ำจึงต้องมองทั้งระบบ ตั้งแต่แหล่งน้ำ โครงสร้างพื้นฐาน พฤติกรรมการใช้น้ำ คุณภาพน้ำ และการบริหารร่วมกันของหลายหน่วยงาน' },
  { type: 'Adaptation', id: 'a11', name: 'Social Protection', th: 'ความเป็นธรรม', scores: { sus: 5, spd: 3, inn: 3, int: 5 }, img: 'Adaptation/30.jpg', desc: 'การ์ดนี้หมายถึงมาตรการคุ้มครองและช่วยเหลือกลุ่มเปราะบางที่ได้รับผลกระทบจากภัยภูมิอากาศ เช่น ผู้สูงอายุ คนพิการ ผู้ป่วย เด็ก และผู้มีรายได้น้อย\nภัยพิบัติมักส่งผลไม่เท่ากัน เพราะบางกลุ่มมีทรัพยากรน้อยกว่า เคลื่อนย้ายลำบากกว่า หรือเข้าถึงข้อมูลได้น้อยกว่า\nการคุ้มครองทางสังคมจึงควรครอบคลุมทั้งเงินช่วยเหลือ บริการสุขภาพ การอพยพ การฟื้นฟูอาชีพ และการดูแลหลังเกิดภัย' },
  { type: 'Adaptation', id: 'a12', name: 'Risk-informed Budgeting', th: 'งบประมาณบนฐานความเสี่ยง', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'Adaptation/31.jpg', desc: 'การ์ดนี้หมายถึงการจัดสรรงบประมาณโดยอ้างอิงข้อมูลความเสี่ยงด้านภูมิอากาศ เช่น พื้นที่น้ำท่วมซ้ำซาก พื้นที่ร้อนจัด กลุ่มเปราะบาง และโครงสร้างพื้นฐานเสี่ยงเสียหาย\nแนวทางนี้ช่วยให้การใช้งบประมาณตรงกับปัญหาจริง ไม่ใช่กระจายงบตามความเคยชินหรือแรงกดดันเฉพาะหน้า\nการจัดงบบนฐานความเสี่ยงยังช่วยให้เมืองลงทุนเชิงป้องกันมากขึ้น แทนที่จะใช้งบจำนวนมากหลังเกิดความเสียหายแล้ว' },
  { type: 'Adaptation', id: 'a13', name: 'Adaptive Governance', th: 'การบริหารเชิงปรับตัว', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'Adaptation/32.jpg', desc: 'การ์ดนี้หมายถึงการบริหารจัดการที่ยืดหยุ่น เรียนรู้ และปรับเปลี่ยนได้ตามสถานการณ์ความเสี่ยงที่เปลี่ยนแปลงไป\nในยุคภูมิอากาศไม่แน่นอน แผนที่ดีไม่ควรเป็นแผนตายตัว แต่ควรมีระบบติดตาม ประเมินผล ทดลอง และปรับปรุงอย่างต่อเนื่อง\nการ์ดนี้ชี้ให้เห็นว่าเมืองต้องมีความสามารถในการเรียนรู้จากเหตุการณ์จริง และเปลี่ยนวิธีทำงานให้ทันกับความเสี่ยงใหม่ ๆ' },
  { type: 'Adaptation', id: 'a14', name: 'Equity-based Adaptation', th: 'ปรับตัวคำนึงความเป็นธรรม', scores: { sus: 5, spd: 3, inn: 3, int: 5 }, img: 'Adaptation/33.jpg', desc: 'การ์ดนี้หมายถึงการปรับตัวต่อสภาพภูมิอากาศโดยคำนึงถึงความเป็นธรรมและความแตกต่างของประชาชนแต่ละกลุ่ม\nมาตรการปรับตัวที่ดีไม่ควรช่วยเฉพาะพื้นที่หรือกลุ่มคนที่มีทรัพยากรมากกว่า แต่ต้องให้ความสำคัญกับผู้ที่เสี่ยงและเปราะบางที่สุด\nการ์ดนี้ชวนให้ตั้งคำถามว่า ใครได้รับผลกระทบมากที่สุด ใครเข้าถึงความช่วยเหลือน้อยที่สุด และเมืองจะออกแบบการปรับตัวให้ไม่ทิ้งใครไว้ข้างหลังได้อย่างไร' },

  // Urban Systems
  { type: 'UrbanSystem', id: 'u1', name: 'Water & Drainage', th: 'ระบบน้ำและระบายน้ำ', scores: { sus: 4, spd: 3, inn: 3, int: 4 }, img: 'System/34.jpg', desc: 'การ์ดนี้หมายถึงระบบน้ำและระบบระบายน้ำของเมือง ครอบคลุมทั้งน้ำประปา น้ำฝน น้ำท่วม น้ำเสีย และการจัดการน้ำในพื้นที่เมือง\nระบบนี้มีบทบาทสำคัญต่อความปลอดภัย สุขอนามัย เศรษฐกิจ และการดำรงชีวิตของประชาชน\nการพัฒนาระบบน้ำและระบายน้ำต้องเชื่อมโยงกับผังเมือง พื้นที่สีเขียว ข้อมูลฝน การดูแลคลอง และการลดสิ่งอุดตันในระบบระบาย' },
  { type: 'UrbanSystem', id: 'u2', name: 'Transport & Mobility', th: 'ระบบขนส่ง', scores: { sus: 4, spd: 3, inn: 4, int: 3 }, img: 'System/39.jpg', desc: 'การ์ดนี้หมายถึงระบบการเดินทางและการเข้าถึงเมือง เช่น ถนน ขนส่งสาธารณะ ทางเท้า ทางจักรยาน และการเดินทางไปยังบริการสำคัญ\nระบบขนส่งที่ดีช่วยให้ประชาชนเดินทางได้ปลอดภัย ลดมลพิษ ลดเวลาเดินทาง และเพิ่มโอกาสในการเข้าถึงงาน การศึกษา และบริการสุขภาพ\nในบริบทภูมิอากาศ เมืองควรออกแบบระบบขนส่งให้ทนต่อภัยพิบัติ ใช้พลังงานสะอาด และไม่ตัดขาดการเดินทางของประชาชนเมื่อเกิดเหตุฉุกเฉิน' },
  { type: 'UrbanSystem', id: 'u3', name: 'Energy & Power', th: 'ระบบพลังงาน', scores: { sus: 5, spd: 2, inn: 5, int: 5 }, img: 'System/38.jpg', desc: 'การ์ดนี้หมายถึงระบบพลังงานและไฟฟ้าของเมือง ซึ่งเป็นพื้นฐานของบ้านเรือน โรงพยาบาล ระบบสื่อสาร ขนส่ง น้ำประปา และบริการฉุกเฉิน\nเมื่อเกิดภัยพิบัติ ไฟฟ้าดับอาจทำให้ผลกระทบลุกลามไปยังหลายระบบพร้อมกัน\nการสร้างระบบพลังงานที่ยืดหยุ่นจึงต้องคำนึงถึงพลังงานสะอาด แหล่งพลังงานสำรอง ระบบไฟฟ้ากระจายตัว และการป้องกันโครงข่ายสำคัญ' },
  { type: 'UrbanSystem', id: 'u4', name: 'Health & Emergency', th: 'ระบบสุขภาพและฉุกเฉิน', scores: { sus: 4, spd: 4, inn: 3, int: 5 }, img: 'System/37.jpg', desc: 'การ์ดนี้หมายถึงระบบสุขภาพและการตอบสนองฉุกเฉินของเมือง เช่น โรงพยาบาล หน่วยกู้ภัย รถพยาบาล ศูนย์พักพิง และระบบประสานเหตุ\nเมื่อเกิดภัยภูมิอากาศ ระบบนี้คือกลไกหลักในการช่วยชีวิต ลดการบาดเจ็บ และดูแลประชาชนที่ได้รับผลกระทบ\nการเตรียมความพร้อมจึงต้องครอบคลุมทั้งบุคลากร อุปกรณ์ เส้นทางเข้าถึง ระบบสื่อสาร และแผนดูแลกลุ่มเปราะบาง' },
  { type: 'UrbanSystem', id: 'u5', name: 'Waste & Sanitation', th: 'ระบบขยะและสุขาภิบาล', scores: { sus: 4, spd: 3, inn: 3, int: 3 }, img: 'System/36.jpg', desc: 'การ์ดนี้หมายถึงระบบขยะ น้ำเสีย และสุขาภิบาลของเมือง ซึ่งเกี่ยวข้องโดยตรงกับสุขภาพ สิ่งแวดล้อม และการปล่อยก๊าซเรือนกระจก\nหากระบบขยะและสุขาภิบาลล้มเหลวในช่วงน้ำท่วมหรือภัยพิบัติ อาจเกิดน้ำปนเปื้อน กลิ่น โรคระบาด และความเสี่ยงต่อชุมชน\nการจัดการที่ดีควรเน้นการลดขยะตั้งแต่ต้นทาง การแยกขยะ การรีไซเคิล การบำบัดน้ำเสีย และการเตรียมแผนจัดการขยะหลังภัยพิบัติ' },
  { type: 'UrbanSystem', id: 'u6', name: 'Housing & Urban Living', th: 'ระบบที่อยู่อาศัยฯ', scores: { sus: 5, spd: 2, inn: 4, int: 5 }, img: 'System/35.jpg', desc: 'การ์ดนี้หมายถึงคุณภาพที่อยู่อาศัยและสภาพการดำรงชีวิตในเมือง เช่น บ้านปลอดภัย บ้านไม่ร้อน บ้านไม่อยู่ในพื้นที่เสี่ยง และการเข้าถึงบริการพื้นฐาน\nที่อยู่อาศัยเป็นจุดที่ประชาชนเผชิญความเสี่ยงภูมิอากาศโดยตรง ไม่ว่าจะเป็นน้ำท่วม ความร้อน ฝุ่น หรือความเสียหายจากพายุ\nการพัฒนาเมืองจึงต้องให้ความสำคัญกับบ้านที่ปลอดภัย เข้าถึงได้ มีคุณภาพชีวิตที่ดี และรองรับความเสี่ยงของสภาพภูมิอากาศในอนาคต' }
];

const dimensions = {
    sus: { th: 'ความยั่งยืน', style: 'สายยั่งยืน', desc: 'เน้นการแก้ไขปัญหาที่ต้นตอและสร้างรากฐานที่มั่นคงระยะยาว' },
    spd: { th: 'ความรวดเร็ว', style: 'สายปฏิบัติการไว', desc: 'เน้นการตอบสนองรวดเร็ว แก้ปัญหาเฉพาะหน้าได้ทันท่วงที' },
    inn: { th: 'นวัตกรรม', style: 'สายนวัตกรรม', desc: 'เน้นการใช้เทคโนโลยีและแนวคิดใหม่ๆ เพื่อทลายข้อจำกัดเดิม' },
    int: { th: 'บูรณาการ', style: 'สายบูรณาการ', desc: 'เน้นความร่วมมือหลายภาคส่วนและการเชื่อมโยงระบบอย่างเป็นองค์รวม' }
};

let currentRound = 1;
let round1Data = null;
let round1Selections = [];
let round2Selections = [];
const restrictedCards = ['m9', 'm10', 'm11', 'a11', 'a12', 'a13', 'a14'];

let gameStartTime = new Date();
let playerCodeStr = 'P-' + Math.floor(1000 + Math.random() * 9000);

// TODO: Replace these with your actual Supabase Project URL and Anon Key
const SUPABASE_URL = "https://gwrxkptbrpssnmrvnkfu.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3cnhrcHRicnBzc25tcnZua2Z1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwMDgwOTYsImV4cCI6MjA5NzU4NDA5Nn0.Qvx1-6bqbS61p_bIiH3ekCXnwAlvD3sU0sC2uJgmK_E";

document.addEventListener('DOMContentLoaded', () => {
    renderCards();

    // Role Selection Logic
    document.getElementById('roleSelect').addEventListener('change', function(e) {
        const otherInput = document.getElementById('roleOther');
        if (e.target.value === 'อื่นๆ') {
            otherInput.classList.remove('hidden');
            otherInput.required = true;
        } else {
            otherInput.classList.add('hidden');
            otherInput.required = false;
        }
    });

    // Form submit
    document.getElementById('climate-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedHazard = document.querySelector('.visual-card[data-group="hazard"].selected');
        const selectedSystem = document.querySelector('.visual-card[data-group="system"].selected');
        const selectedMitigations = document.querySelectorAll('.visual-card[data-group="mitigation"].selected');
        const selectedAdaptations = document.querySelectorAll('.visual-card[data-group="adaptation"].selected');

        let isValid = true;

        if (!selectedHazard) {
            document.getElementById('hazardError').textContent = 'กรุณาเลือกการ์ดภัย 1 ใบ';
            isValid = false;
        } else { document.getElementById('hazardError').textContent = ''; }

        if (!selectedSystem) {
            document.getElementById('systemError').textContent = 'กรุณาเลือกการ์ดระบบเมือง 1 ใบ';
            isValid = false;
        } else { document.getElementById('systemError').textContent = ''; }

        const reqCount = currentRound === 1 ? 2 : 3;

        if (selectedMitigations.length !== reqCount) {
            document.getElementById('mitigationError').textContent = `กรุณาเลือกการ์ด Mitigation ${reqCount} ใบ`;
            isValid = false;
        } else { document.getElementById('mitigationError').textContent = ''; }

        if (selectedAdaptations.length !== reqCount) {
            document.getElementById('adaptationError').textContent = `กรุณาเลือกการ์ด Adaptation ${reqCount} ใบ`;
            isValid = false;
        } else { document.getElementById('adaptationError').textContent = ''; }

        if (isValid) analyzeResults();
    });

    // Next Round Button
    document.getElementById('nextRoundBtn').addEventListener('click', () => {
        startRoundTwo();
    });

    // Reset Button
    document.getElementById('resetBtn').addEventListener('click', () => {
        resetGame();
    });

    // Export PDF Button
    document.getElementById('exportPdfBtn').addEventListener('click', () => {
        populatePdfTemplate();
        const pdfTemplate = document.getElementById('pdf-template');
        const mainApp = document.querySelector('main.card-container');
        
        window.scrollTo(0, 0); // Scroll to top to prevent clipping

        // Swap display: hide main app, show PDF template as static flow
        mainApp.style.display = 'none';
        pdfTemplate.style.position = 'static';
        pdfTemplate.style.left = 'auto';
        pdfTemplate.style.top = 'auto';
        pdfTemplate.style.zIndex = 'auto';
        pdfTemplate.style.display = 'block';

        const opt = {
            margin:       0,
            filename:     'Climate_Action_Result.pdf',
            image:        { type: 'jpeg', quality: 1 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Fire and forget data to Supabase
        sendDataToSupabase();

        // Provide a slight delay so the UI updates and paints completely
        setTimeout(() => {
            if (typeof html2pdf === 'undefined') {
                alert('เกิดข้อผิดพลาด: ไม่พบไลบรารี html2pdf กรุณาเชื่อมต่ออินเทอร์เน็ตหรือตรวจสอบการโหลดสคริปต์');
                pdfTemplate.style.position = 'absolute';
                pdfTemplate.style.left = '-9999px';
                mainApp.style.display = '';
                return;
            }

            html2pdf().set(opt).from(pdfTemplate).save().then(() => {
                // Restore hidden state
                pdfTemplate.style.position = 'absolute';
                pdfTemplate.style.left = '-9999px';
                mainApp.style.display = '';
            }).catch(err => {
                console.error("PDF Export Error: ", err);
                alert("เกิดข้อผิดพลาดในการสร้าง PDF: อาจเกิดจากข้อจำกัดด้านความปลอดภัยของเบราว์เซอร์เมื่อเปิดไฟล์ตรงๆ (CORS) แนะนำให้รันผ่าน Local Server ครับ");
                pdfTemplate.style.position = 'absolute';
                pdfTemplate.style.left = '-9999px';
                mainApp.style.display = '';
            });
        }, 500); // 500ms delay to ensure everything is painted
    });

    // Close Modal Button
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        document.getElementById('infoModal').classList.add('hidden');
    });
    // Click outside modal to close
    document.getElementById('infoModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('infoModal')) {
            document.getElementById('infoModal').classList.add('hidden');
        }
    });
});

function renderCards() {
    const hazardGrid = document.getElementById('hazardGrid');
    const systemGrid = document.getElementById('systemGrid');
    const mitigationGrid = document.getElementById('mitigationGrid');
    const adaptationGrid = document.getElementById('adaptationGrid');

    if (currentRound === 1) {
        hazardGrid.innerHTML = '';
        cardsData.forEach(card => {
            if (card.type === 'Hazard') {
                hazardGrid.appendChild(createVisualCard(card, 'hazard', 'single', 1));
            }
        });
    }

    systemGrid.innerHTML = '';
    mitigationGrid.innerHTML = '';
    adaptationGrid.innerHTML = '';

    cardsData.forEach(card => {
        const reqCount = currentRound === 1 ? 2 : 3;
        if (card.type === 'UrbanSystem') {
            systemGrid.appendChild(createVisualCard(card, 'system', 'single', 1));
        } else if (card.type === 'Mitigation') {
            if (currentRound === 1 && restrictedCards.includes(card.id)) return;
            mitigationGrid.appendChild(createVisualCard(card, 'mitigation', 'multi', reqCount));
        } else if (card.type === 'Adaptation') {
            if (currentRound === 1 && restrictedCards.includes(card.id)) return;
            adaptationGrid.appendChild(createVisualCard(card, 'adaptation', 'multi', reqCount));
        }
    });
}

function createVisualCard(card, groupName, type, maxLimit) {
    const el = document.createElement('div');
    el.className = 'visual-card';
    el.dataset.id = card.id;
    el.dataset.group = groupName;
    
    el.innerHTML = `
        <div class="visual-card-img" style="background-image: url('${card.img}')"></div>
        <div class="visual-card-content">
            <div class="visual-card-title">${card.th}</div>
            <div class="visual-card-subtitle">${card.name}</div>
        </div>
        <i class="fa-solid fa-circle-info info-icon" data-id="${card.id}" title="ดูรายละเอียด"></i>
    `;

    // Handle Info Icon Click
    const infoIcon = el.querySelector('.info-icon');
    infoIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card selection
        showCardInfo(card);
    });

    el.addEventListener('click', () => {
        if (el.classList.contains('disabled') || el.classList.contains('locked')) return;

        if (type === 'single') {
            document.querySelectorAll(`.visual-card[data-group="${groupName}"]`).forEach(c => c.classList.remove('selected'));
            el.classList.add('selected');
            document.getElementById(`${groupName}Error`).textContent = '';
        } else if (type === 'multi') {
            if (el.classList.contains('selected')) {
                el.classList.remove('selected');
            } else {
                const selectedCount = document.querySelectorAll(`.visual-card[data-group="${groupName}"].selected`).length;
                if (selectedCount < maxLimit) {
                    el.classList.add('selected');
                }
            }
            updateLimits(groupName, maxLimit);
            
            const countNow = document.querySelectorAll(`.visual-card[data-group="${groupName}"].selected`).length;
            if (countNow === maxLimit) {
                document.getElementById(`${groupName}Error`).textContent = '';
            }
        }
    });
    
    return el;
}

function showCardInfo(card) {
    document.getElementById('modalTitle').textContent = card.th;
    document.getElementById('modalSubtitle').textContent = card.name;
    document.getElementById('modalImg').src = card.img;
    // Replace newlines with <br> for proper formatting
    document.getElementById('modalDesc').innerHTML = card.desc.replace(/\n/g, '<br><br>');
    document.getElementById('infoModal').classList.remove('hidden');
}

function updateLimits(groupName, maxLimit) {
    const allCards = document.querySelectorAll(`.visual-card[data-group="${groupName}"]`);
    const selectedCount = document.querySelectorAll(`.visual-card[data-group="${groupName}"].selected`).length;
    
    allCards.forEach(card => {
        if (!card.classList.contains('selected') && !card.classList.contains('locked')) {
            if (selectedCount >= maxLimit) {
                card.classList.add('disabled');
            } else {
                card.classList.remove('disabled');
            }
        }
    });
}

function analyzeResults() {
    const roleTitle = document.getElementById('roleSelect').value;
    const roleName = document.getElementById('roleName').value;
    const fullName = `${roleTitle} ${roleName}`;
    const hazardId = document.querySelector('.visual-card[data-group="hazard"].selected').dataset.id;
    const systemId = document.querySelector('.visual-card[data-group="system"].selected').dataset.id;
    const mIds = Array.from(document.querySelectorAll('.visual-card[data-group="mitigation"].selected')).map(el => el.dataset.id);
    const aIds = Array.from(document.querySelectorAll('.visual-card[data-group="adaptation"].selected')).map(el => el.dataset.id);

    const hazard = cardsData.find(c => c.id === hazardId);
    const system = cardsData.find(c => c.id === systemId);
    const mitigations = cardsData.filter(c => mIds.includes(c.id));
    const adaptations = cardsData.filter(c => aIds.includes(c.id));
    
    const selectedSolutions = [...mitigations, ...adaptations, system];
    const allSelectedForThisRound = [hazard, ...mitigations, ...adaptations, system];

    // Calculate averages of solutions
    const avgScores = { sus: 0, spd: 0, inn: 0, int: 0 };
    selectedSolutions.forEach(sol => {
        avgScores.sus += sol.scores.sus;
        avgScores.spd += sol.scores.spd;
        avgScores.inn += sol.scores.inn;
        avgScores.int += sol.scores.int;
    });
    const count = selectedSolutions.length; // 5
    for (let key in avgScores) {
        avgScores[key] = avgScores[key] / count;
    }

    // Determine Management Style (Highest score)
    let maxKey = 'sus';
    for (let key in avgScores) {
        if (avgScores[key] > avgScores[maxKey]) {
            maxKey = key;
        }
    }

    let maxGapKey = null;
    let maxGapValue = -Infinity;
    for (let key in hazard.scores) {
        let gap = hazard.scores[key] - avgScores[key];
        if (gap > maxGapValue) {
            maxGapValue = gap;
            maxGapKey = key;
        }
    }

    if (currentRound === 1) {
        round1Data = { avgScores: { ...avgScores }, maxKey, styleTh: dimensions[maxKey].style };
        
        round1Selections = [...allSelectedForThisRound];
        
        document.getElementById('resultRoundTitle').textContent = 'ผลการวิเคราะห์ รอบที่ 1 (ทรัพยากรจำกัด)';
        document.getElementById('resultRoleName').textContent = fullName;
        document.getElementById('managementStyle').textContent = `ผู้บริหาร${dimensions[maxKey].style}`;
        document.getElementById('styleDescription').textContent = dimensions[maxKey].desc;

        document.getElementById('strengthsText').innerHTML = `คุณมีจุดเด่นด้าน <strong>${dimensions[maxKey].th}</strong> สูงที่สุด แสดงว่าชุดมาตรการที่คุณเลือกมุ่งเน้นไปที่${dimensions[maxKey].desc}`;
        
        if (maxGapValue > 0) {
            document.getElementById('improvementsText').innerHTML = `ควรเพิ่มมิติ <strong>${dimensions[maxGapKey].th}</strong> ให้มากขึ้น`;
            document.getElementById('hazardRequirementText').innerHTML = `(ภัยต้องการมิตินี้ถึง ${hazard.scores[maxGapKey]}/5 แต่ชุดที่คุณเลือกมีค่าเฉลี่ย ${avgScores[maxGapKey].toFixed(1)}/5)`;
        } else {
            document.getElementById('improvementsText').innerHTML = `ครอบคลุมทุกมิติที่ภัยนี้ต้องการได้เป็นอย่างดี!`;
            document.getElementById('hazardRequirementText').innerHTML = '';
        }

        renderScoreBars(avgScores);
        document.getElementById('chosenCardsSection').classList.add('hidden');
        document.getElementById('r2Box').classList.add('hidden');
        document.getElementById('exportPdfBtn').classList.add('hidden');
    } 
    else if (currentRound === 2) {
        document.getElementById('resultRoundTitle').textContent = 'ผลการวิเคราะห์ รอบที่ 2 (ปลดล็อกศักยภาพ)';
        document.getElementById('resultRoleName').textContent = fullName;
        document.getElementById('managementStyle').textContent = `ผู้บริหาร${dimensions[maxKey].style}`;
        document.getElementById('styleDescription').textContent = dimensions[maxKey].desc;
        
        document.getElementById('strengthsText').innerHTML = `ในรอบนี้จุดเด่นด้าน <strong>${dimensions[maxKey].th}</strong> ของคุณโดดเด่นที่สุด`;
        
        if (maxGapValue > 0) {
            document.getElementById('improvementsText').innerHTML = `แต่ยังต้องพยายามเติม <strong>${dimensions[maxGapKey].th}</strong> ต่อไป`;
            document.getElementById('hazardRequirementText').innerHTML = `(ภัยต้องการถึง ${hazard.scores[maxGapKey]}/5 คุณทำได้ ${avgScores[maxGapKey].toFixed(1)}/5)`;
        } else {
            document.getElementById('improvementsText').innerHTML = `สามารถรับมือกับปัญหาได้อย่างสมบูรณ์แบบในทุกมิติ!`;
            document.getElementById('hazardRequirementText').innerHTML = '';
        }

        renderScoreBars(avgScores, round1Data.avgScores);

        // Populate Comparison
        document.getElementById('comparisonSection').classList.remove('hidden');
        if (maxKey !== round1Data.maxKey) {
            document.getElementById('evolutionText').innerHTML = `คุณได้ยกระดับตัวเองจาก <strong>${round1Data.styleTh}</strong> สู่การเป็น <strong>ผู้บริหาร${dimensions[maxKey].style}</strong>`;
        } else {
            document.getElementById('evolutionText').innerHTML = `คุณยังคงรักษาจุดแข็งการเป็น <strong>${round1Data.styleTh}</strong> ได้อย่างเหนียวแน่น และมีประสิทธิภาพที่ดียิ่งขึ้น`;
        }

        const impList = document.getElementById('improvedDimensions');
        const gapList = document.getElementById('remainingGaps');
        impList.innerHTML = '';
        gapList.innerHTML = '';

        for (let key in dimensions) {
            let diff = avgScores[key] - round1Data.avgScores[key];
            if (diff > 0) {
                impList.innerHTML += `<li><strong>${dimensions[key].th}:</strong> เพิ่มขึ้น <span style="color:#56ab2f">+${diff.toFixed(1)}</span></li>`;
            } else if (diff < 0) {
                gapList.innerHTML += `<li><strong>${dimensions[key].th}:</strong> ลดลง <span style="color:var(--accent)">${diff.toFixed(1)}</span></li>`;
            }
        }
        if (impList.innerHTML === '') impList.innerHTML = '<li>ไม่มีมิติที่คะแนนเพิ่มขึ้นจากรอบแรก</li>';
        if (gapList.innerHTML === '') gapList.innerHTML = '<li>คุณสามารถรักษาและเพิ่มประสิทธิภาพได้ในทุกมิติ!</li>';

        round2Selections = [...allSelectedForThisRound];
        
        // Show the chosen cards section
        document.getElementById('chosenCardsSection').classList.remove('hidden');
        document.getElementById('r2Box').classList.remove('hidden');
        
        // Populate lists
        const r1List = document.getElementById('r1CardList');
        r1List.innerHTML = '';
        round1Selections.forEach(c => {
            const typeLabel = c.type === 'Hazard' ? 'ภัย' : (c.type === 'UrbanSystem' ? 'ระบบเมือง' : c.type);
            r1List.innerHTML += `<li style="margin-bottom: 5px;"><span style="display:inline-block; width:80px; opacity:0.8; font-size:0.85em;">[${typeLabel}]</span> <strong>${c.th}</strong></li>`;
        });
        
        const r2List = document.getElementById('r2CardList');
        r2List.innerHTML = '';
        round2Selections.forEach(c => {
            const typeLabel = c.type === 'Hazard' ? 'ภัย' : (c.type === 'UrbanSystem' ? 'ระบบเมือง' : c.type);
            r2List.innerHTML += `<li style="margin-bottom: 5px;"><span style="display:inline-block; width:80px; opacity:0.8; font-size:0.85em;">[${typeLabel}]</span> <strong>${c.th}</strong></li>`;
        });
        
        // Show PDF button
        document.getElementById('exportPdfBtn').classList.remove('hidden');

        // ==== PERSONA & RUBRIC INTEGRATION ====
        if (typeof generatePersonaAnalysis === 'function') {
            const pData = generatePersonaAnalysis(allSelectedForThisRound);
            
            document.getElementById('personaSection').classList.remove('hidden');
            
            document.getElementById('personaTitle').textContent = pData.personaDetails.th;
            document.getElementById('personaDesc').textContent = `"${pData.personaDetails.desc}"`;
            document.getElementById('personaTotalScore').textContent = pData.totalScore;
            document.getElementById('personaTier').textContent = pData.tier;

            const rBody = document.getElementById('rubricTableBody');
            rBody.innerHTML = '';
            const criteriaLabels = [
                'เข้าใจภัยและความเสี่ยง', 'สมดุล Mitigation / Adaptation', 'คิดเชิงระบบเมือง',
                'คำนึงถึงประชาชนและกลุ่มเปราะบาง', 'ใช้ข้อมูล กติกา และงบประมาณ', 'นำไปปฏิบัติได้จริง'
            ];
            pData.scores.forEach((score, idx) => {
                rBody.innerHTML += `
                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                        <td style="padding: 1rem; color: var(--text-muted);">${criteriaLabels[idx]}</td>
                        <td style="padding: 1rem; text-align: center; font-weight: bold; color: ${score >= 3 ? '#56ab2f' : 'var(--accent)'};">${score}</td>
                        <td style="padding: 1rem; color: var(--text-muted); font-size: 0.9em;">${pData.remarks[idx]}</td>
                    </tr>
                `;
            });

            document.getElementById('personaOverview').innerHTML = pData.overview;
            document.getElementById('personaCardInsights').innerHTML = pData.cardInsights;
            
            document.getElementById('personaWeaknesses').innerHTML = pData.weaknesses.map(w => `<li>${w}</li>`).join('');
            document.getElementById('personaTrainings').innerHTML = pData.trainings.map(t => `<li>${t}</li>`).join('');
            document.getElementById('personaRecCards').innerHTML = pData.recCards.map(r => `<li>${r}</li>`).join('');
        }
    }

    // Switch screens
    document.getElementById('form-card').classList.add('hidden');
    document.getElementById('result-card').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderScoreBars(scores, prevScores = null) {
    const container = document.getElementById('scoreBars');
    container.innerHTML = '';
    
    const keys = ['sus', 'spd', 'inn', 'int'];
    keys.forEach(key => {
        const percent = (scores[key] / 5) * 100;
        let diffHtml = '';
        
        if (prevScores) {
            let diff = scores[key] - prevScores[key];
            let diffClass = diff > 0 ? 'positive' : (diff < 0 ? 'negative' : 'neutral');
            let diffSign = diff > 0 ? '+' : '';
            diffHtml = `<span class="score-diff ${diffClass}">(${diffSign}${diff.toFixed(1)})</span>`;
        }

        const item = document.createElement('div');
        item.className = 'score-bar-item';
        item.innerHTML = `
            <div class="score-bar-label">
                <span>${dimensions[key].th} ${diffHtml}</span>
                <span>${scores[key].toFixed(1)}/5</span>
            </div>
            <div class="score-bar-track">
                <div class="score-bar-fill" style="width: 0%"></div>
            </div>
        `;
        container.appendChild(item);

        setTimeout(() => {
            item.querySelector('.score-bar-fill').style.width = `${percent}%`;
        }, 100);
    });
}

function startRoundTwo() {
    currentRound = 2;
    document.getElementById('roundTitle').textContent = 'รอบที่ 2: การจัดการขั้นสูง (ปลดล็อกนโยบาย)';
    document.getElementById('roundInstruction').innerHTML = 'ตอนนี้คุณมีอำนาจและเครื่องมือในการแก้ปัญหาครบถ้วน เลือกมาตรการ (ประเภทละ 3 ใบ) และระบบเมืองใหม่เพื่อแก้ <strong>ภัยเดิม</strong> ให้ดีกว่าเดิม!';
    
    document.getElementById('submitBtn').innerHTML = 'เปรียบเทียบผลลัพธ์รอบ 2 <i class="fa-solid fa-code-compare"></i>';
    document.getElementById('nextRoundBtn').classList.add('hidden');
    document.getElementById('resetBtn').classList.remove('hidden');

    // Lock Role
    document.getElementById('roleSelect').disabled = true;
    document.getElementById('roleName').disabled = true;

    // Lock Hazard visually
    document.querySelectorAll('.visual-card[data-group="hazard"]').forEach(c => {
        if (!c.classList.contains('selected')) {
            c.classList.add('disabled');
        }
        c.classList.add('locked');
    });

    // Re-render Mitigation, Adaptation, System for full access
    renderCards();

    // Reset UI state
    document.getElementById('result-card').classList.add('hidden');
    document.getElementById('form-card').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetGame() {
    currentRound = 1;
    round1Data = null;
    gameStartTime = new Date();
    playerCodeStr = 'P-' + Math.floor(1000 + Math.random() * 9000);
    
    // Reset Form UI
    document.getElementById('roundTitle').textContent = 'รอบที่ 1: การจัดการเบื้องต้น (ทรัพยากรจำกัด)';
    document.getElementById('roundInstruction').innerHTML = 'สวมบทบาทเป็น <strong>ผู้บริหารท้องถิ่น</strong> เลือกการ์ดภัยที่เผชิญและมาตรการแก้ปัญหา เพื่อค้นพบสไตล์การทำงานของคุณ!';
    document.getElementById('submitBtn').innerHTML = 'วิเคราะห์ผลลัพธ์รอบที่ 1 <i class="fa-solid fa-chart-pie"></i>';
    
    document.getElementById('roleSelect').disabled = false;
    document.getElementById('roleName').disabled = false;
    document.getElementById('climate-form').reset();

    document.getElementById('nextRoundBtn').classList.remove('hidden');
    document.getElementById('resetBtn').classList.add('hidden');
    document.getElementById('comparisonSection').classList.add('hidden');
    
    round1Selections = [];
    round2Selections = [];
    document.getElementById('exportPdfBtn').classList.add('hidden');
    document.getElementById('chosenCardsSection').classList.add('hidden');
    document.getElementById('personaSection').classList.add('hidden');

    renderCards(); // Will re-render round 1 restricted cards

    document.getElementById('result-card').classList.add('hidden');
    document.getElementById('form-card').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function populatePdfTemplate() {
    const roleSelect = document.getElementById('roleSelect');
    const roleName = document.getElementById('roleName');
    const roleOther = document.getElementById('roleOther');
    
    let position = roleSelect.options[roleSelect.selectedIndex]?.text || 'ผู้นำเมือง';
    if (roleSelect.value === 'อื่นๆ' && roleOther.value) {
        position = roleOther.value;
    }
    
    const playerName = position + ' - ' + (roleName.value || 'ไม่ระบุชื่อ');
    document.getElementById('pdfPlayerName').textContent = playerName;

    // Time calculation
    const now = new Date();
    const timeDiffMs = now - gameStartTime;
    const totalMinutes = Math.floor(timeDiffMs / 60000);
    const totalSeconds = Math.floor((timeDiffMs % 60000) / 1000);
    const dateString = now.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    const timeString = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    
    document.getElementById('pdfTimeInfo').textContent = `วันที่เข้ากิจกรรม: ${dateString} ${timeString} น. | ใช้เวลาตัดสินใจเลือกการ์ดรวม: ${totalMinutes} นาที ${totalSeconds} วินาที`;

    // Helper to generate compact card html
    const renderPdfCard = (c) => {
        const imgSrc = (window.IMAGE_B64 && window.IMAGE_B64[c.img]) ? window.IMAGE_B64[c.img] : c.img;
        return `
        <div style="display: flex; align-items: center; border: 1px solid #eee; border-radius: 4px; padding: 4px; background: #fff; height: 38px; overflow: hidden;">
            <div style="width: 30px; height: 30px; background-image: url('${imgSrc}'); background-size: cover; background-position: center; border-radius: 3px; flex-shrink: 0; margin-right: 8px;"></div>
            <div style="flex-grow: 1; min-width: 0;">
                <div style="font-size: 11px; font-weight: bold; color: #13293D; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${c.th}</div>
                <div style="font-size: 9px; color: #888;">${c.type}</div>
            </div>
        </div>
        `;
    };

    document.getElementById('pdfR1Cards').innerHTML = round1Selections.map(renderPdfCard).join('');
    document.getElementById('pdfR2Cards').innerHTML = round2Selections.map(renderPdfCard).join('');

    const calcAvg = (cards) => {
        const solutions = cards.filter(c => c.type !== 'Hazard');
        const avg = { sus: 0, spd: 0, inn: 0, int: 0 };
        if (solutions.length === 0) return avg;
        solutions.forEach(c => {
            if (c.scores) {
                avg.sus += c.scores.sus || 0;
                avg.spd += c.scores.spd || 0;
                avg.inn += c.scores.inn || 0;
                avg.int += c.scores.int || 0;
            }
        });
        avg.sus /= solutions.length;
        avg.spd /= solutions.length;
        avg.inn /= solutions.length;
        avg.int /= solutions.length;
        return avg;
    };

    // Generate score bars
    const scores1 = calcAvg(round1Selections);
    const scores2 = calcAvg(round2Selections);
    const keys = ['sus', 'spd', 'inn', 'int'];
    const sBars = document.getElementById('pdfScoreBars');
    sBars.innerHTML = '';
    
    keys.forEach(key => {
        const p1 = (scores1[key] / 5) * 100;
        const p2 = (scores2[key] / 5) * 100;
        const color1 = '#bce2bb';
        const color2 = '#56ab2f';
        sBars.innerHTML += `
            <div style="margin-bottom: 8px;">
                <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: bold; color: #333; margin-bottom: 3px;">
                    <span>${dimensions[key].th}</span>
                    <span>${scores1[key].toFixed(1)} <i class="fa-solid fa-arrow-right" style="color:#aaa; font-size:9px;"></i> ${scores2[key].toFixed(1)}/5</span>
                </div>
                <div style="background: #eee; border-radius: 10px; height: 14px; position: relative; overflow: hidden;">
                    <div style="position: absolute; top: 0; left: 0; height: 100%; width: ${p2}%; background: ${color2}; z-index: 1;"></div>
                    <div style="position: absolute; top: 0; left: 0; height: 100%; width: ${p1}%; background: ${color1}; z-index: 2; border-right: 2px solid #fff;"></div>
                </div>
            </div>
        `;
    });

    // Generate Persona Data
    if (typeof generatePersonaAnalysis === 'function') {
        const pData = generatePersonaAnalysis(round2Selections);
        document.getElementById('pdfPersonaTitle').textContent = pData.personaDetails.th;
        document.getElementById('pdfPersonaDesc').textContent = `"${pData.personaDetails.desc}"`;
        document.getElementById('pdfPersonaScore').textContent = pData.totalScore;
        document.getElementById('pdfPersonaOverview').innerHTML = pData.overview;
        
        document.getElementById('pdfStrengths').innerHTML = pData.remarks.filter(r => r.includes('ดี') || r.includes('ชัดเจน') || r.includes('เป็นระบบ')).map(r => `<li>${r}</li>`).join('');
        document.getElementById('pdfImprovements').innerHTML = pData.weaknesses.map(w => `<li>${w}</li>`).join('');
        document.getElementById('pdfTrainings').innerHTML = pData.trainings.map(t => `<li>${t}</li>`).join('');
    }
}

function sendDataToSupabase() {
    if (SUPABASE_URL === "YOUR_SUPABASE_URL" || SUPABASE_URL === "") {
        console.warn("ยังไม่ได้ตั้งค่า SUPABASE_URL ข้อมูลจะไม่ถูกส่งไปยังฐานข้อมูล");
        return;
    }

    const roleSelect = document.getElementById('roleSelect');
    const roleName = document.getElementById('roleName').value || 'ไม่ระบุชื่อ';
    const roleOther = document.getElementById('roleOther').value;
    let position = roleSelect.options[roleSelect.selectedIndex]?.text || 'ไม่ระบุ';
    if (roleSelect.value === 'อื่นๆ' && roleOther) {
        position = roleOther;
    }

    const now = new Date();
    const timeDiffMs = now - gameStartTime;
    const totalMinutes = Math.floor(timeDiffMs / 60000);
    const dateString = now.toLocaleDateString('th-TH', { year: 'numeric', month: '2-digit', day: '2-digit' }) + ' ' + now.toLocaleTimeString('th-TH');

    // Helper functions
    const getCardsByType = (cards, type) => cards.filter(c => c.type === type).map(c => c.th).join(', ');
    const getCardByType = (cards, type) => cards.find(c => c.type === type)?.th || '';

    // Scores
    const calcAvg = (cards) => {
        const solutions = cards.filter(c => c.type !== 'Hazard');
        const avg = { sus: 0, spd: 0, inn: 0, int: 0 };
        if (solutions.length === 0) return avg;
        solutions.forEach(c => {
            if (c.scores) {
                avg.sus += c.scores.sus || 0; avg.spd += c.scores.spd || 0;
                avg.inn += c.scores.inn || 0; avg.int += c.scores.int || 0;
            }
        });
        avg.sus /= solutions.length; avg.spd /= solutions.length;
        avg.inn /= solutions.length; avg.int /= solutions.length;
        return avg;
    };
    
    const scores1 = calcAvg(round1Selections);
    const scores2 = calcAvg(round2Selections);
    let personaTier = '';
    let totalScore = 0;
    
    if (typeof generatePersonaAnalysis === 'function') {
        const pData = generatePersonaAnalysis(round2Selections);
        personaTier = pData.personaDetails.th;
        totalScore = pData.totalScore;
    }

    // Prepare payload matching the Supabase table column names
    const payload = {
        played_timestamp: dateString,
        time_spent_mins: totalMinutes,
        player_code: playerCodeStr,
        player_name: roleName,
        player_position: position,
        organization_type: document.getElementById('orgType').value || '',
        experience_years: parseInt(document.getElementById('expYears').value) || 0,
        disaster_experience: document.getElementById('disasterExp').value || '',
        
        r1_hazard: getCardByType(round1Selections, 'Hazard'),
        r1_system: getCardByType(round1Selections, 'System'),
        r1_mitigation: getCardsByType(round1Selections, 'Mitigation'),
        r1_adaptation: getCardsByType(round1Selections, 'Adaptation'),
        r1_score_sus: parseFloat(scores1.sus.toFixed(2)),
        r1_score_spd: parseFloat(scores1.spd.toFixed(2)),
        r1_score_inn: parseFloat(scores1.inn.toFixed(2)),
        r1_score_int: parseFloat(scores1.int.toFixed(2)),
        
        r2_hazard: getCardByType(round2Selections, 'Hazard'),
        r2_system: getCardByType(round2Selections, 'System'),
        r2_mitigation: getCardsByType(round2Selections, 'Mitigation'),
        r2_adaptation: getCardsByType(round2Selections, 'Adaptation'),
        r2_score_sus: parseFloat(scores2.sus.toFixed(2)),
        r2_score_spd: parseFloat(scores2.spd.toFixed(2)),
        r2_score_inn: parseFloat(scores2.inn.toFixed(2)),
        r2_score_int: parseFloat(scores2.int.toFixed(2)),
        
        persona_style: personaTier,
        persona_score: parseFloat(totalScore)
    };

    // Send data directly to Supabase via REST API
    fetch(`${SUPABASE_URL}/rest/v1/game_sessions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
            'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
    }).then(response => {
        if (!response.ok) {
            console.error("Supabase Error Response:", response.status, response.statusText);
            alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล (Error " + response.status + ")");
        } else {
            console.log("Data sent to Supabase successfully.");
            alert("Thank you");
        }
    }).catch(err => {
        console.error("Error sending data to Supabase:", err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต");
    });
}
