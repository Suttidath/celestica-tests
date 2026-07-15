# Database schema — ระบบการเรียนการสอน

Schema เขียนด้วย [DBML](https://dbml.dbdiagram.io/docs/) นำโค้ดด้านล่างไปวางที่ [dbdiagram.io](https://dbdiagram.io/) เพื่อดู diagram แบบ visual

## ตาราง

- `students` — นักเรียน
- `teachers` — ครูผู้สอน
- `subjects` — รายวิชา (teacher_id เป็น unique เพื่อบังคับความสัมพันธ์ 1 ครู : 1 วิชา)
- `enrollments` — บันทึกการลงทะเบียนเรียน
- `class_sessions` — บันทึกรายละเอียดการสอนของครูในแต่ละคาบของวิชา
- `attendance` — การเข้าเรียนของนักเรียนในแต่ละคาบเรียน

## DBML

```dbml
Enum enrollment_status {
  registered
  dropped
  completed
}

Enum attendance_status {
  present
  absent
  late
  excused
}

Table students {
  student_id      int          [pk, increment]
  student_code    varchar(20)  [unique, not null]
  first_name      varchar(100) [not null]
  last_name       varchar(100) [not null]
  email           varchar(150) [unique]
  phone           varchar(20)
  date_of_birth   date
  gender          varchar(10)
  address         varchar(255)
  created_at      timestamp    [default: `now()`]

  Note: 'นักเรียน'
}

Table teachers {
  teacher_id      int          [pk, increment]
  teacher_code    varchar(20)  [unique, not null]
  first_name      varchar(100) [not null]
  last_name       varchar(100) [not null]
  email           varchar(150) [unique]
  phone           varchar(20)
  created_at      timestamp    [default: `now()`]

  Note: 'ครูผู้สอน'
}

Table subjects {
  subject_id      int          [pk, increment]
  subject_code    varchar(20)  [unique, not null]
  subject_name    varchar(150) [not null]
  description     text
  teacher_id      int          [unique]
  created_at      timestamp    [default: `now()`]

  Note: 'รายวิชา — teacher_id เป็น unique เพื่อบังคับ 1 ครู : 1 วิชา'
}

Table enrollments {
  enrollment_id   int          [pk, increment]
  student_id      int          [not null]
  subject_id      int          [not null]
  enrollment_date date         [not null]
  status          enrollment_status [default: 'registered']
  grade           varchar(5)

  indexes {
    (student_id, subject_id) [unique, name: 'uq_enroll_student_subject']
    student_id
    subject_id
  }

  Note: 'ลงทะเบียนเรียน'
}

Table class_sessions {
  session_id      int          [pk, increment]
  subject_id      int          [not null]
  session_date    date         [not null]
  start_time      time
  end_time        time
  topic           varchar(255)
  room            varchar(50)
  created_at      timestamp    [default: `now()`]

  indexes {
    (subject_id, session_date) [name: 'idx_sessions_subject_date']
  }

  Note: 'บันทึกรายละเอียดการสอนของครูในแต่ละคาบของวิชา'
}

Table attendance {
  attendance_id   int          [pk, increment]
  session_id      int          [not null]
  student_id      int          [not null]
  status          attendance_status [default: 'present']
  check_in_time   time
  remarks         varchar(255)

  indexes {
    (session_id, student_id) [unique, name: 'uq_att_session_student']
    student_id
  }

  Note: 'การเข้าเรียนของนักเรียนในแต่ละคาบเรียน'
}


Ref: subjects.teacher_id > teachers.teacher_id       // 1:1
Ref: enrollments.student_id > students.student_id    // M:1
Ref: enrollments.subject_id > subjects.subject_id    // M:1
Ref: class_sessions.subject_id > subjects.subject_id // M:1
Ref: attendance.session_id > class_sessions.session_id // M:1
Ref: attendance.student_id > students.student_id     // M:1
```
