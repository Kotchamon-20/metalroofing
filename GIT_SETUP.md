# คำสั่งสำหรับอัพโหลดไฟล์ขึ้น Git

รันคำสั่งต่อไปนี้ใน terminal จากโฟลเดอร์โปรเจกต์:

```bash
# 1. เริ่มต้น git repository (ถ้ายังไม่ได้ทำ)
git init

# 2. เพิ่ม remote repository
git remote add origin https://github.com/Kotchamon-20/metalroofing.git
# หรือถ้ามี remote อยู่แล้ว ให้ใช้คำสั่งนี้แทน:
# git remote set-url origin https://github.com/Kotchamon-20/metalroofing.git

# 3. ตั้งชื่อ branch เป็น main (ถ้ายังไม่ได้ตั้ง)
git branch -M main

# 4. Pull จาก repository ก่อน (ถ้ามีไฟล์อยู่แล้ว)
git pull origin main --allow-unrelated-histories

# 5. เพิ่มไฟล์ทั้งหมด
git add .

# 6. Commit ไฟล์
git commit -m "Initial commit"

# 7. Push ไปยัง repository
git push -u origin main
```

**หมายเหตุ:** 
- ถ้า repository ยังว่างอยู่ ให้ใช้คำสั่งข้างต้น
- ถ้า repository มีไฟล์อยู่แล้ว อาจต้องใช้ `git pull` ก่อน หรือ `git push -u origin main --force` (ระวัง: จะทับไฟล์เดิม)

