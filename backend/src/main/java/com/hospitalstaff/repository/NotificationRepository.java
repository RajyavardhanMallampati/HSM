package com.hospitalstaff.repository;

import com.hospitalstaff.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByIsReadFalseOrderByTimestampDesc();
    List<Notification> findTop50ByOrderByTimestampDesc();
}
