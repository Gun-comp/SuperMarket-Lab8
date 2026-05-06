# Supermarket Management System (Lab 8)

ระบบจัดการคลังสินค้าเบื้องต้น พัฒนาด้วย Node.js, Express, และ MySQL โดยใช้โครงสร้างแบบ MVC (Model-View-Controller)

---

## โครงสร้างโปรเจกต์
- controllers/: จัดการตรรกะการทำงาน (CRUD และ Image Management)
- database/: เก็บไฟล์ .sql สำหรับโครงสร้างฐานข้อมูล
- models/: ตั้งค่าการเชื่อมต่อฐานข้อมูล MySQL
- public/uploads/: โฟลเดอร์เก็บรูปภาพสินค้า
- routes/: กำหนดเส้นทาง URL ทั้งหมดของระบบ
- views/: ไฟล์หน้าจอแสดงผล (.ejs)

---

## การติดตั้งและใช้งาน

### 1. เตรียมฐานข้อมูล
- นำเข้าไฟล์ .sql ในโฟลเดอร์ database/ เข้าสู่ phpMyAdmin
- ตรวจสอบให้แน่ใจว่าคอลัมน์ชื่อสินค้าคือ NAME (ตัวพิมพ์ใหญ่ทั้งหมด)

### 2. ติดตั้ง Library
เปิด Terminal ในโฟลเดอร์โปรเจกต์แล้วรัน:
npm install

### 3. เริ่มใช้งานระบบ
node app.js
เปิด Browser ไปที่: http://localhost:3000

---

## คุณสมบัติของระบบ
- CRUD Operations: เพิ่ม, แสดง, แก้ไข และลบข้อมูลสินค้าได้สมบูรณ์
- Image Management: รองรับการอัปโหลดรูปภาพด้วย Multer และมีระบบลบไฟล์ภาพเก่าอัตโนมัติเมื่อมีการแก้ไขหรือลบสินค้า
- Inventory Logic: แสดงสถานะสินค้าเป็นสีแดงเมื่อ Stock = 0
- User Experience: ใช้ Bootstrap Modal ในการยืนยันการลบสินค้า แทนการใช้ Alert ของ Browser

---
จัดทำโดย: โชติธนกฤต อารีมิตร (Chottanakrit Aree-mit)