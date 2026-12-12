export const UNITS = [
  {
    id: 'unit1',
    number: 1,
    title: 'จัดการตารางคำนวณ',
    engTitle: 'Manage Spreadsheet',
    description:
      'เรียนรู้การตั้งชื่อไฟล์ ปรับขนาดความกว้างคอลัมน์ และซ่อนแถวข้อมูลที่ไม่ต้องการให้แสดงบนหน้าจอ',
    status: 'available',
    missionCount: 3,
    duration: '10 นาที',
  },
  {
    id: 'unit2',
    number: 2,
    title: 'ปรับแต่งข้อมูลในแผ่นงาน',
    engTitle: 'Manage Row & Column',
    description:
      'ฝึกใช้ AutoFill ลากเติมลำดับเลขอัตโนมัติ เรียงลำดับข้อมูล (Sort A-Z) และกรองข้อมูลตามเงื่อนไข (Filter)',
    status: 'available',
    missionCount: 3,
    duration: '12 นาที',
  },
  {
    id: 'unit3',
    number: 3,
    title: 'การคำนวณและสูตรพื้นฐาน',
    engTitle: 'Basic Formulas (SUM, AVERAGE)',
    description:
      'เริ่มต้นเขียนสูตรหาผลรวม ค่าเฉลี่ย สูงสุด-ต่ำสุด สำหรับงานบัญชีและสรุปยอดขายเบื้องต้น',
    status: 'available',
    missionCount: 3,
    duration: '15 นาที',
  },
  {
    id: 'unit4',
    number: 4,
    title: 'การจัดรูปแบบตารางและสีเงื่อนไข',
    engTitle: 'Formatting & Conditional Formatting',
    description:
      'ใส่สกุลเงินบาท ตีเส้นขอบ ผสานเซลล์ และไฮไลต์สีอัตโนมัติเมื่อคะแนนหรือยอดขายเข้าเงื่อนไข',
    status: 'available',
    missionCount: 3,
    duration: '15 นาที',
  },
  {
    id: 'unit5',
    number: 5,
    title: 'การสร้างกราฟและแผนภูมิ',
    engTitle: 'Charts & Visualizations',
    description:
      'เปลี่ยนตัวเลขในตารางให้เป็นกราฟแท่ง กราฟเส้น และแผนภูมิวงกลม เพื่อนำเสนองานอย่างมืออาชีพ',
    status: 'available',
    missionCount: 3,
    duration: '15 นาที',
  },
  {
    id: 'unit6',
    number: 6,
    title: 'ฟังก์ชันเงื่อนไขและค้นหาข้อมูล',
    engTitle: 'IF, COUNTIF & VLOOKUP',
    description:
      'ตรวจสอบสถานะ ผ่าน/ไม่ผ่าน ด้วยสูตร IF นับจำนวนด้วย COUNTIF และดึงข้อมูลสินค้าด้วย VLOOKUP',
    status: 'available',
    missionCount: 3,
    duration: '20 นาที',
  },
  {
    id: 'unit7',
    number: 7,
    title: 'การแชร์และการส่งออกไฟล์',
    engTitle: 'Share, Collaborate & Export',
    description:
      'ตั้งค่าสิทธิ์การแชร์ (Viewer / Editor) ทำงานพร้อมเพื่อนผ่าน Comment และดาวน์โหลดเป็น PDF/Excel',
    status: 'available',
    missionCount: 3,
    duration: '10 นาที',
  },
];

export const GETTING_STARTED_STEPS = [
  {
    step: 1,
    title: 'เข้าสู่ระบบ Google Drive',
    engPath: 'drive.google.com',
    detail:
      'เปิดเว็บเบราว์เซอร์ (Chrome) แล้วไปที่ drive.google.com จากนั้นล็อกอินด้วยบัญชี Gmail ของโรงเรียนหรือบัญชีส่วนตัว',
    tip: 'ไม่ต้องติดตั้งโปรแกรมเพิ่ม ใช้งานผ่านอินเทอร์เน็ตได้ทันทีทั้งคอมพิวเตอร์และมือถือ',
  },
  {
    step: 2,
    title: 'กดปุ่มสร้างไฟล์ใหม่',
    engPath: '+ New (ใหม่)',
    detail:
      'มองไปที่มุมซ้ายบนของหน้าจอ Google Drive แล้วคลิกปุ่ม "+ New" (หรือ "+ ใหม่") ที่มีเครื่องหมายบวกสีสันสดใส',
    tip: 'ถ้าต้องการเก็บงานให้เป็นระเบียบ แนะนำให้สร้างโฟลเดอร์วิชาก่อนแล้วค่อยกดสร้างไฟล์ข้างใน',
  },
  {
    step: 3,
    title: 'เลือก Google Sheets',
    engPath: '+ New > Google Sheets > Blank spreadsheet',
    detail:
      'เลือกเมนู "Google Sheets" (ไอคอนสีเขียวรูปตาราง) ระบบจะเปิดแท็บใหม่พร้อมหน้ากระดาษตารางเปล่าทันที',
    tip: 'ไฟล์ใหม่จะถูกตั้งชื่อเริ่มต้นว่า "Untitled spreadsheet" ควรเปลี่ยนชื่อทันทีเพื่อไม่ให้สับสน',
  },
  {
    step: 4,
    title: 'พิมพ์งานได้เลย บันทึกให้อัตโนมัติ!',
    engPath: 'File > Download (เมื่อต้องการเซฟลงเครื่อง)',
    detail:
      'ทุกครั้งที่พิมพ์ข้อมูล ระบบจะเซฟลง Cloud อัตโนมัติ และหากครูให้ส่งไฟล์ Excel หรือ PDF ให้ไปที่ File > Download',
    tip: 'สังเกตไอคอนรูปก้อนเมฆด้านบน ถ้ามีเครื่องหมายถูก แปลว่างานปลอดภัยถูกบันทึกแล้ว!',
  },
];

export const ANATOMY_ITEMS = [
  {
    id: 'title-bar',
    label: 'Title & Menu Bar',
    thaiTitle: 'ชื่อไฟล์และแถบเมนู (Title & Menu Bar)',
    badge: 'ด้านบนสุด',
    description:
      'ใช้ตั้งชื่อไฟล์งาน (แทนคำว่า Untitled spreadsheet) และรวมคำสั่งหลักทั้งหมด เช่น File > Download, Edit, Insert, Format, Data',
    example: 'ตัวอย่างการใช้งาน: คลิกชื่อไฟล์เพื่อตั้งชื่อ "รายการสินค้า_ปวช1" หรือกด File > Download > PDF',
  },
  {
    id: 'formula-bar',
    label: 'Formula Bar',
    thaiTitle: 'แถบสูตรคำนวณ (Formula Bar — fx)',
    badge: 'ช่องแสดงค่าและสูตร',
    description:
      'แสดงข้อมูลหรือสูตรคำนวณที่แท้จริงของเซลล์ที่เรากำลังเลือกอยู่ สามารถคลิกพิมพ์แก้ไขข้อความหรือพิมพ์สูตร (=SUM...) ในช่องนี้ได้สะดวก',
    example: 'ตัวอย่าง: ในตารางอาจโชว์เลข 150 แต่ใน Formula Bar จะโชว์สูตรจริงว่า =B2+B3',
  },
  {
    id: 'column-header',
    label: 'Column Header',
    thaiTitle: 'หัวคอลัมน์แนวตั้ง (Column Header: A, B, C...)',
    badge: 'แนวตั้ง (A - Z)',
    description:
      'ตัวอักษรภาษาอังกฤษ A, B, C... ด้านบน ใช้ระบุตำแหน่งคอลัมน์แนวตั้ง สามารถคลิกเพื่อเลือกทั้งคอลัมน์ หรือลากเส้นขอบด้านขวาเพื่อขยายความกว้าง',
    example: 'เคล็ดลับ: ถ้าตัวหนังสือยาวจนล้นช่อง ให้ลากเส้นขอบระหว่างคอลัมน์ A กับ B ออกไปทางขวา',
  },
  {
    id: 'row-header',
    label: 'Row Header',
    thaiTitle: 'หัวแถวแนวนอน (Row Header: 1, 2, 3...)',
    badge: 'แนวนอน (1, 2, 3...)',
    description:
      'ตัวเลข 1, 2, 3... ด้านซ้ายมือ ใช้ระบุตำแหน่งแถวแนวนอน สามารถคลิกขวาที่เลขแถวเพื่อ แทรกแถว (Insert row), ลบแถว (Delete row) หรือ ซ่อนแถว (Hide row)',
    example: 'เคล็ดลับ: การซ่อนแถว (Hide row) จะซ่อนแค่สายตา ไม่ได้ลบข้อมูลทิ้ง กดลูกศรเล็กๆ เพื่อเปิดคืนได้',
  },
  {
    id: 'active-cell',
    label: 'Active Cell',
    thaiTitle: 'เซลล์ที่กำลังเลือก (Active Cell)',
    badge: 'จุดตัด คอลัมน์ + แถว',
    description:
      'ช่องสี่เหลี่ยมกรอบสีน้ำเงินที่พร้อมรับการพิมพ์ เรียกชื่อตามคอลัมน์ตามด้วยแถว เช่น คอลัมน์ B แถว 2 เรียกว่า "B2" มุมขวาล่างมีจุดสี่เหลี่ยมเล็กๆ ไว้ลาก AutoFill',
    example: 'จุดสี่เหลี่ยมเล็กสีน้ำเงินมุมขวาล่าง (Fill Handle) ใช้ลากเติมเลข 1, 2, 3 หรือก็อปปี้สูตรได้ไวมาก!',
  },
  {
    id: 'sheet-tabs',
    label: 'Sheet Tabs',
    thaiTitle: 'แท็บแผ่นงานด้านล่าง (Sheet Tabs)',
    badge: 'ด้านล่างซ้าย',
    description:
      'ใช้สลับหน้ากระดาษ (แผ่นงาน) ภายในไฟล์เดียวกันเหมือนสมุดที่มีหลายหน้า กดปุ่ม "+" เพื่อเพิ่มแผ่นงานใหม่ และดับเบิลคลิกที่ชื่อ "Sheet1" เพื่อเปลี่ยนชื่อแท็บได้',
    example: 'ตัวอย่าง: ไฟล์บัญชีร้านค้า 1 ไฟล์ อาจแยกแท็บเป็น "รายรับ", "รายจ่าย", "สรุปยอด"',
  },
];

export const COMPARISON_ROWS = [
  {
    topic: 'การบันทึกงาน (Saving)',
    sheets: 'Cloud Auto-save บันทึกอัตโนมัติทุกวินาที ไฟดับหรือคอมค้างงานก็ไม่หาย',
    traditional: 'ต้องคอยกด Ctrl + S เองบ่อยๆ ถ้าลืมเซฟแล้วเครื่องดับอาจต้องทำใหม่',
  },
  {
    topic: 'ดูประวัติการแก้ไขย้อนหลัง',
    sheets: 'มี Version History (File > Version history) ย้อนดูและกู้คืนเวอร์ชันเก่าได้ทันที',
    traditional: 'มักต้องเซฟแยกหลายไฟล์ เช่น งาน_v1, งาน_v2, งาน_Final_จริงจัง',
  },
  {
    topic: 'การทำงานกลุ่มร่วมกับเพื่อน',
    sheets: 'แชร์ลิงก์แล้วช่วยกันพิมพ์พร้อมกันได้หลายคนแบบเรียลไทม์ เห็นเคอร์เซอร์เพื่อนทันที',
    traditional: 'ต้องส่งไฟล์ไปมาทางแชทหรือแฟลชไดรฟ์ แล้วค่อยมานั่งรวมไฟล์ทีหลัง',
  },
  {
    topic: 'การเข้าถึงและอุปกรณ์',
    sheets: 'เปิดงานได้ทุกที่ผ่านเบราว์เซอร์ มือถือ แท็บเล็ต หรือคอมโรงเรียน โดยไม่ต้องลงโปรแกรม',
    traditional: 'ต้องติดตั้งโปรแกรมในเครื่อง และพกไฟล์ติดตัวไปเปิดเครื่องอื่น',
  },
  {
    topic: 'ค่าใช้จ่ายในการเริ่มต้น',
    sheets: 'ใช้งานฟรี 100% เพียงมีบัญชี Google (Gmail)',
    traditional: 'ซอฟต์แวร์ลิขสิทธิ์ส่วนใหญ่มีค่าบริการรายเดือน/รายปี',
  },
];
