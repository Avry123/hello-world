import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class AttendanceEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.attendanceRecords)
    user: User;

    @Column({ nullable: true })
    clockIn: Date;

    @Column({ nullable: true })
    clockOut: Date;

    @CreateDateColumn()
    createdAt: Date;
}
