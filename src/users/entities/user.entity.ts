import { AttendanceEntity } from "src/attendance/attendance.entity/attendance.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    name!: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column({ default: true })
    isActive!: boolean;

    @Column({ default: "" })
    profilePicture!: string;

    @OneToMany(() => AttendanceEntity, (attendance) => attendance.user)
    attendanceRecords: AttendanceEntity[];
}
