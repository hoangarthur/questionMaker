// Application state
let currentPage = 0;
let userName = '';
let results = [];
let pageStartTimes = {};
let allPageTimes = []; // Store all page times including non-question pages

// Question to page mapping
const questionToPage = {
    'Q1': 'q1Page',
    'Q2': 'q2Page',
    'Q3': 'q3Page',
    'Q4': 'q4Page',
    'Q5': 'q5Page',
    'Q6': 'q6Page'
};

// Page to question mapping (for tracking which question is on which page)
const pageToQuestion = {
    'q1Page': 'Q1',
    'q2Page': 'Q2',
    'q3Page': 'Q3',
    'q4Page': 'Q4',
    'q5Page': 'Q5',
    'q6Page': 'Q6'
};

// Base page order (will be modified based on selections)
let pages = [
    'page0',       // Order selection
    'tutorialPage',// Tutorial resources
    'page1',       // Name input
    'vizPage1',    // Visualization 1
    'q1Page',      // Q1 (will be reordered)
    'q2Page',      // Q2 (will be reordered)
    'q3Page',      // Q3 (will be reordered)
    'susPage1',    // SUS Survey 1
    'vizPage2',    // Visualization 2
    'q4Page',      // Q4 (will be reordered)
    'q5Page',      // Q5 (will be reordered)
    'q6Page',      // Q6 (will be reordered)
    'susPage2',    // SUS Survey 2
    'thankYouPage' // Thank you
];

// Initialize EmailJS (if available)
(function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("YOUR_PUBLIC_KEY"); // Will need to be configured if using EmailJS
    }
})();

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add change listeners to prevent duplicate selections
    setupOrderSelects();
    
    // Handle order form submission (page 0)
    document.getElementById('orderForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get question orders
        const orderA1 = document.getElementById('orderA1').value;
        const orderA2 = document.getElementById('orderA2').value;
        const orderA3 = document.getElementById('orderA3').value;
        const orderB1 = document.getElementById('orderB1').value;
        const orderB2 = document.getElementById('orderB2').value;
        const orderB3 = document.getElementById('orderB3').value;
        
        // Validate all selections are made
        if (!orderA1 || !orderA2 || !orderA3 || !orderB1 || !orderB2 || !orderB3) {
            alert('Please select question orders for both Option A and Option B.');
            return;
        }
        
        // Validate no duplicates in Option A
        if (orderA1 === orderA2 || orderA1 === orderA3 || orderA2 === orderA3) {
            alert('Option A: Please select three different questions.');
            return;
        }
        
        // Validate no duplicates in Option B
        if (orderB1 === orderB2 || orderB1 === orderB3 || orderB2 === orderB3) {
            alert('Option B: Please select three different questions.');
            return;
        }
        
        // Reorder pages based on selections
        reorderPages([orderA1, orderA2, orderA3], [orderB1, orderB2, orderB3]);
        
        nextPage();
    });
    
    // Handle name form submission (page 1)
    document.getElementById('nameForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        
        if (firstName && lastName) {
            userName = `${firstName} ${lastName}`;
            nextPage();
        }
    });

    // Track time when page becomes visible
    trackPageTime();
});

// Setup order select dropdowns to prevent duplicates
function setupOrderSelects() {
    const allSelects = document.querySelectorAll('.order-select');
    
    allSelects.forEach(select => {
        select.addEventListener('change', function() {
            validateOrderSelects();
        });
    });
}

// Validate and update order selects to prevent duplicates
function validateOrderSelects() {
    // Get all selects in Option A
    const selectsA = [
        document.getElementById('orderA1'),
        document.getElementById('orderA2'),
        document.getElementById('orderA3')
    ];
    
    // Get all selects in Option B
    const selectsB = [
        document.getElementById('orderB1'),
        document.getElementById('orderB2'),
        document.getElementById('orderB3')
    ];
    
    // Validate Option A
    validateSelectGroup(selectsA);
    
    // Validate Option B
    validateSelectGroup(selectsB);
}

// Validate a group of selects to prevent duplicates
function validateSelectGroup(selects) {
    const values = selects.map(s => s.value).filter(v => v);
    const duplicates = values.filter((v, i) => values.indexOf(v) !== i);
    
    selects.forEach(select => {
        const currentValue = select.value;
        const otherValues = selects.filter(s => s !== select).map(s => s.value).filter(v => v);
        
        // Enable/disable options based on other selections
        Array.from(select.options).forEach(option => {
            if (option.value && option.value === currentValue) {
                option.disabled = false; // Current selection is always enabled
            } else if (option.value && otherValues.includes(option.value)) {
                option.disabled = true; // Disable if already selected elsewhere
            } else {
                option.disabled = false; // Enable if not selected
            }
        });
    });
}

// Reorder pages based on question order selections
function reorderPages(orderA, orderB) {
    // Create new pages array
    const newPages = ['page0']; // Start with order selection
    
    // Add tutorial page
    newPages.push('tutorialPage');
    
    // Add name input
    newPages.push('page1');
    
    // Add visualization 1
    newPages.push('vizPage1');
    
    // Add questions in Option A order (Q1-Q3)
    orderA.forEach(q => {
        newPages.push(questionToPage[q]);
    });
    
    // Add SUS Survey 1
    newPages.push('susPage1');
    
    // Add visualization 2
    newPages.push('vizPage2');
    
    // Add questions in Option B order (Q4-Q6)
    orderB.forEach(q => {
        newPages.push(questionToPage[q]);
    });
    
    // Add SUS Survey 2 and thank you page
    newPages.push('susPage2');
    newPages.push('thankYouPage');
    
    // Update pages array
    pages = newPages;
    
    console.log('Pages reordered:', pages);
}

// Track time spent on current page
function trackPageTime() {
    const pageId = pages[currentPage];
    if (pageId && !pageStartTimes[pageId]) {
        pageStartTimes[pageId] = new Date();
    }
}

// Record time spent on a page
function recordPageTime(pageId) {
    if (pageStartTimes[pageId]) {
        const startTime = pageStartTimes[pageId];
        const endTime = new Date();
        const timeSpent = Math.round((endTime - startTime) / 1000); // in seconds
        
        const timeData = {
            pageId: pageId,
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
            timeSpent: timeSpent
        };
        
        // Check if we've already recorded this page time to prevent duplicates
        const alreadyRecorded = allPageTimes.some(pt => 
            pt.pageId === pageId && 
            pt.startTime === timeData.startTime
        );
        
        // Store all page times only if not already recorded
        if (!alreadyRecorded) {
            allPageTimes.push(timeData);
        }
        
        // Clear the start time to prevent re-recording
        delete pageStartTimes[pageId];
        
        return timeData;
    }
    return null;
}

// Navigate to next page
function nextPage() {
    // Record time for current page (only if not already recorded)
    const pageId = pages[currentPage];
    const timeData = recordPageTime(pageId);
    
    // Hide current page
    document.getElementById(pageId).style.display = 'none';
    
    // Move to next page
    currentPage++;
    
    if (currentPage < pages.length) {
        // Show next page
        const nextPageId = pages[currentPage];
        document.getElementById(nextPageId).style.display = 'block';
        
        // Reset start time for new page
        pageStartTimes = {};
        trackPageTime();
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Check if we reached thank you page and display results form
        if (nextPageId === 'thankYouPage') {
            setTimeout(() => {
                displayResultsForm();
            }, 500);
        }
    }
}

// Submit answer and move to next page
function submitAnswer(questionName, answerId) {
    const answerElement = document.getElementById(answerId);
    const answer = answerElement.value.trim();
    
    if (!answer) {
        alert('Please provide an answer before proceeding.');
        return;
    }
    
    // Record time for current question page (before moving to next)
    const pageId = pages[currentPage];
    const timeData = recordPageTime(pageId);
    
    // Store result
    const result = {
        userName: userName,
        questionName: questionName,
        userAnswer: answer,
        startTime: timeData ? timeData.startTime : new Date().toISOString(),
        endTime: timeData ? timeData.endTime : new Date().toISOString(),
        timeSpent: timeData ? timeData.timeSpent : 0
    };
    
    results.push(result);
    
    // Clear answer field
    answerElement.value = '';
    
    // Move to next page (this will also try to record time, but recordPageTime now prevents duplicates)
    nextPage();
    
    // If this was the last question (Q6), prepare to send email after SUS survey
    if (questionName === 'Q6') {
        // Email will be sent from thank you page
    }
}

// Format results for display/email
function formatResults() {
    let emailBody = `Questionnaire Results\n\n`;
    emailBody += `User Name: ${userName}\n\n`;
    emailBody += `Results:\n`;
    emailBody += `${'='.repeat(80)}\n\n`;
    
    results.forEach((result, index) => {
        emailBody += `Question ${index + 1}: ${result.questionName}\n`;
        emailBody += `Answer: ${result.userAnswer}\n`;
        emailBody += `Start Time: ${new Date(result.startTime).toLocaleString()}\n`;
        emailBody += `End Time: ${new Date(result.endTime).toLocaleString()}\n`;
        emailBody += `Time Spent: ${result.timeSpent} seconds\n`;
        emailBody += `${'-'.repeat(80)}\n\n`;
    });
    
    // Also include all page navigation times
    emailBody += `\nAll Page Times:\n`;
    emailBody += `${'='.repeat(80)}\n`;
    allPageTimes.forEach((pageTime, index) => {
        const pageName = getPageName(pageTime.pageId);
        emailBody += `${index + 1}. ${pageName} (${pageTime.pageId})\n`;
        emailBody += `   Start: ${new Date(pageTime.startTime).toLocaleString()}\n`;
        emailBody += `   End: ${new Date(pageTime.endTime).toLocaleString()}\n`;
        emailBody += `   Time Spent: ${pageTime.timeSpent} seconds\n\n`;
    });
    
    return emailBody;
}

// Display results in form
function displayResultsForm() {
    const emailBody = formatResults();
    const emailBodyTextarea = document.getElementById('emailBody');
    if (emailBodyTextarea) {
        emailBodyTextarea.value = emailBody;
    }
}

// Submit results form
function submitResultsForm(event) {
    event.preventDefault();
    
    const emailTo = document.getElementById('emailTo').value;
    const emailSubject = document.getElementById('emailSubject').value;
    const emailBody = document.getElementById('emailBody').value;
    
    // Create mailto link
    const subject = encodeURIComponent(emailSubject);
    const body = encodeURIComponent(emailBody);
    const mailtoLink = `mailto:${emailTo}?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Email client opened. Please send the email to complete the submission.');
}

// Copy results to clipboard
function copyToClipboard() {
    const emailBody = document.getElementById('emailBody');
    emailBody.select();
    emailBody.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        document.execCommand('copy');
        alert('Results copied to clipboard!');
    } catch (err) {
        // Fallback for modern browsers
        navigator.clipboard.writeText(emailBody.value).then(() => {
            alert('Results copied to clipboard!');
        }).catch(() => {
            alert('Failed to copy. Please manually select and copy the text.');
        });
    }
}

// Get friendly page name
function getPageName(pageId) {
    const pageNames = {
        'page0': 'Question Order Selection',
        'tutorialPage': 'Visualization Tutorials',
        'page1': 'Name Input',
        'vizPage1': 'Visualization 1',
        'q1Page': 'Question 1',
        'q2Page': 'Question 2',
        'q3Page': 'Question 3',
        'susPage1': 'SUS Survey - Part 1',
        'vizPage2': 'Visualization 2',
        'q4Page': 'Question 4',
        'q5Page': 'Question 5',
        'q6Page': 'Question 6',
        'susPage2': 'SUS Survey - Part 2',
        'thankYouPage': 'Thank You Page'
    };
    return pageNames[pageId] || pageId;
}

// Export for use in HTML
window.nextPage = nextPage;
window.submitAnswer = submitAnswer;
window.submitResultsForm = submitResultsForm;
window.copyToClipboard = copyToClipboard;

