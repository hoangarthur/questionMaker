# Data Visualization Questionnaire

A multi-page questionnaire application for collecting user responses about data visualizations with time tracking and email submission.

## Features

- **Multi-page questionnaire flow** with 12 pages total
- **Time tracking** for each page/question
- **Answer validation** - users must provide answers before proceeding
- **Email submission** of results
- **Modern, responsive UI** with smooth transitions

## Pages Flow

1. **Page 0**: Name input (First and Last name)
2. **Page 1**: Tableau Visualization 1
3. **Page 2**: Question 1 - Highest pedestrian crossings port in 2003
4. **Page 3**: Question 2 - Highest mode of transportation in 1996
5. **Page 4**: Question 3 - Truck crossings in 2023 at Laredo, Texas
6. **SUS Survey Page 1**: Link to Google Forms SUS survey
7. **Page 5**: Tableau Visualization 2
8. **Page 6**: Question 4 - Highest mode of transportation in 1996
9. **Page 7**: Question 5 - Highest pedestrian crossings port in 2003
10. **Page 8**: Question 6 - Truck crossings in 2023 at Laredo, Texas
11. **SUS Survey Page 2**: Link to Google Forms SUS survey
12. **Thank You Page**: Final page with email submission

## Data Collected

For each question, the system tracks:
- User name
- Question name
- User answer
- Start time
- End time
- Time spent (in seconds)

All page navigation times are also tracked and included in the email.

## Email Setup

The application uses a `mailto:` link to send results to `hoangnguyen2146@gmail.com`. This will open the user's default email client with the results pre-filled.

### Optional: EmailJS Setup (for automatic email sending)

If you want automatic email sending without user interaction, you can set up EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Create an email template
4. Update `script.js`:
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS public key
   - Uncomment the EmailJS code block in `sendResultsEmail()` function
   - Replace `YOUR_SERVICE_ID` and `YOUR_TEMPLATE_ID` with your actual IDs

## Usage

1. Open `index.html` in a web browser
2. Fill in your first and last name
3. Navigate through all pages
4. Answer all questions
5. Complete the SUS surveys when prompted
6. Results will be automatically sent via email when you reach the thank you page

## Files

- `index.html` - Main HTML structure
- `script.js` - JavaScript logic for navigation, validation, time tracking, and email
- `styles.css` - CSS styling for the application
- `README.md` - This file

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## Notes

- All answers are required before proceeding to the next question
- Visualization pages can be navigated without input
- Time tracking starts automatically when a page is displayed
- Results are logged to the browser console for debugging

