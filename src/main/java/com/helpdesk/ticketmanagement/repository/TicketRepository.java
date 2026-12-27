package com.helpdesk.ticketmanagement.repository;

import com.helpdesk.ticketmanagement.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import com.helpdesk.ticketmanagement.enums.SlaStatus;
import java.time.LocalDateTime;
import java.util.List;
import com.helpdesk.ticketmanagement.enums.TicketPriority;
import com.helpdesk.ticketmanagement.enums.TicketStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByDeletedFalse();

    List<Ticket> findByAgent_IdAndDeletedFalse(Long agentId);
    List<Ticket> findByStatusAndDeletedFalse(TicketStatus status);
    List<Ticket> findByPriorityAndDeletedFalse(TicketPriority priority);
    List<Ticket> findByTitleContainingIgnoreCaseAndDeletedFalse(String title);
    List<Ticket> findByTitleContainingIgnoreCaseAndStatusAndPriorityAndDeletedFalse(
            String title,
            TicketStatus status,
            TicketPriority priority
    );
    List<Ticket> findBySlaStatusAndDeletedFalse(SlaStatus slaStatus);



  // Pagination and sorting
  Page<Ticket> findByDeletedFalse(Pageable pageable);


    Page<Ticket> findAll(Pageable pageable);


    //     SLA Breach detection
    List<Ticket> findBySlaDueAtBeforeAndStatusNotInAndDeletedFalse(
            LocalDateTime currentTime,
            List<TicketStatus> excludedStatuses
    );

    long countByDeletedFalse();

    long countByStatusAndDeletedFalse(TicketStatus status);

    long countBySlaStatusAndDeletedFalse(SlaStatus slaStatus);

    long countByAgent_IdAndDeletedFalse(Long agentId);

    long countByPriorityAndDeletedFalse(TicketPriority priority);

    long countByAgent_DepartmentAndDeletedFalse(String department);

    long countByStatusInAndDeletedFalse(List<TicketStatus> statuses);

    Optional<Ticket> findByIdAndDeletedFalse(Long id);

    boolean existsByIdAndAgent_EmailIgnoreCaseAndDeletedFalse(
            Long id,
            String email
    );

}