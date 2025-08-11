document.addEventListener('DOMContentLoaded', function() {
    // Calendar functionality
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    // Sample events data
    const events = [
        {
            id: 1,
            title: "Mid-Term Exams",
            date: new Date(currentYear, currentMonth, 15),
            time: "8:00 AM - 4:00 PM",
            location: "Examination Halls",
            description: "All students are required to check their examination schedules."
        },
        {
            id: 2,
            title: "Career Fair",
            date: new Date(currentYear, currentMonth, 22),
            time: "9:00 AM - 4:00 PM",
            location: "College Grounds",
            description: "Meet potential employers and explore career opportunities."
        },
        {
            id: 3,
            title: "Sports Day",
            date: new Date(currentYear, currentMonth, 30),
            time: "8:00 AM - 5:00 PM",
            location: "Sports Field",
            description: "Inter-department competitions and awards ceremony."
        },
        {
            id: 4,
            title: "Department Meeting",
            date: new Date(currentYear, currentMonth, 5),
            time: "2:00 PM - 4:00 PM",
            location: "Lecture Hall 3",
            description: "Monthly department meeting for all staff."
        }
    ];
    
    // DOM elements
    const monthYearElement = document.getElementById('current-month');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const calendarGrid = document.querySelector('.calendar-grid');
    const listView = document.getElementById('list-view');
    const viewToggleBtns = document.querySelectorAll('.view-toggle button');
    
    // Initialize calendar
    function initCalendar() {
        updateMonthYear();
        renderMonthView();
        renderListView();
    }
    
    // Update month/year display
    function updateMonthYear() {
        const monthNames = ["January", "February", "March", "April", "May", "June", 
                          "July", "August", "September", "October", "November", "December"];
        monthYearElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    // Render month view
    function renderMonthView() {
        // Clear previous days
        while (calendarGrid.children.length > 7) {
            calendarGrid.removeChild(calendarGrid.lastChild);
        }
        
        // Get first day of month and total days
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        
        // Add empty cells for days before first day of month
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Add cells for each day of the month
        for (let i = 1; i <= daysInMonth; i++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            
            // Highlight today
            const today = new Date();
            if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
                dayCell.classList.add('today');
            }
            
            // Add date number
            const dateElement = document.createElement('div');
            dateElement.className = 'date';
            dateElement.textContent = i;
            dayCell.appendChild(dateElement);
            
            // Add events for this day
            const dayEvents = events.filter(event => 
                event.date.getDate() === i && 
                event.date.getMonth() === currentMonth && 
                event.date.getFullYear() === currentYear
            );
            
            dayEvents.forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.className = 'calendar-event';
                eventElement.textContent = event.title;
                eventElement.title = `${event.title}\n${event.time}\n${event.location}`;
                dayCell.appendChild(eventElement);
            });
            
            calendarGrid.appendChild(dayCell);
        }
    }
    
    // Render list view
    function renderListView() {
        // Clear previous events
        listView.innerHTML = '';
        
        // Filter events for current month
        const monthEvents = events.filter(event => 
            event.date.getMonth() === currentMonth && 
            event.date.getFullYear() === currentYear
        );
        
        // Sort events by date
        monthEvents.sort((a, b) => a.date - b.date);
        
        // Add events to list view
        monthEvents.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = 'list-event';
            
            // Event date
            const eventDate = document.createElement('div');
            eventDate.className = 'list-event-date';
            
            const dayElement = document.createElement('span');
            dayElement.className = 'day';
            dayElement.textContent = event.date.getDate();
            
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                              "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const monthElement = document.createElement('span');
            monthElement.className = 'month';
            monthElement.textContent = monthNames[event.date.getMonth()];
            
            eventDate.appendChild(dayElement);
            eventDate.appendChild(monthElement);
            
            // Event content
            const eventContent = document.createElement('div');
            eventContent.className = 'list-event-content';
            
            const titleElement = document.createElement('h3');
            titleElement.textContent = event.title;
            
            const timeElement = document.createElement('p');
            timeElement.className = 'list-event-time';
            timeElement.innerHTML = `<i class="far fa-clock"></i> ${event.time}`;
            
            const locationElement = document.createElement('p');
            locationElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${event.location}`;
            
            eventContent.appendChild(titleElement);
            eventContent.appendChild(timeElement);
            eventContent.appendChild(locationElement);
            
            eventElement.appendChild(eventDate);
            eventElement.appendChild(eventContent);
            
            listView.appendChild(eventElement);
        });
        
        // If no events, show message
        if (monthEvents.length === 0) {
            const noEvents = document.createElement('p');
            noEvents.textContent = 'No events scheduled for this month.';
            noEvents.style.textAlign = 'center';
            noEvents.style.padding = '20px';
            listView.appendChild(noEvents);
        }
    }
    
    // Change month
    function changeMonth(step) {
        currentMonth += step;
        
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        } else if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        
        updateMonthYear();
        renderMonthView();
        renderListView();
    }
    
    // Event listeners
    prevMonthBtn.addEventListener('click', () => changeMonth(-1));
    nextMonthBtn.addEventListener('click', () => changeMonth(1));
    
    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewToggleBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.calendar-view > div').forEach(view => {
                view.classList.remove('active');
            });
            
            document.getElementById(`${this.dataset.view}-view`).classList.add('active');
        });
    });
    
    // Initialize
    initCalendar();
});