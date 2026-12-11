# Matter Lab: Coastal McIntosh (Grade 8, S8P1)

Four weekly station sets for Unit 5B Matter plus a Week 5 review. Weeks 1 to 4 each have a Word Lab and Stations A, B, and C. Week 5 has a warm-up, three review stations, and a bonus S8P1.e station.

| Week | Standard | Stations | Unit 5 test items |
|---|---|---|---|
| 1 Classifying Matter | S8P1.a | Word Lab, Read the Model, Build the Model, Boiling Point Data | Q1, Q2, Q3 |
| 2 States of Matter | S8P1.b | Word Lab, Watch Then Read the Model, Build the States, Explain the Tire Pressure | Q4, Q5, Q6 |
| 3 Properties and Changes | S8P1.c, S8P1.d | Word Lab, The Mystery Sinker, Design a Fair Test, Physical or Chemical | Q7 to Q12 |
| 4 Reactions and Conservation | S8P1.f (S8P1.e spiral) | Word Lab, Count the Atoms, Build the Products, Where Did the Mass Go | Q13, Q14, Q15 |
| 5 Unit Review | S8P1.a to f (S8P1.e bonus) | Word Warm-up, Classify and Move Particles, Properties and Changes, Conservation of Matter, Bonus: Atoms and the Periodic Table | All |

The teacher page has a full task-by-task map (Station map and rubric tab).

## Files

- `index.html` is the student lab.
- `teacher.html` is the password-protected results page.
- `content.js` holds all the lab text, questions, and answers. Edit wording here.
- `lab.js` and `styles.css` run the lab and style it.
- `config.js` holds the Apps Script link.
- `Code.gs` is the Google Apps Script backend. It goes in Apps Script, not on GitHub.

## Setup (about 15 minutes)

### Step 1. Make the results sheet
1. In Google Drive, create a new Google Sheet. Name it `Matter Lab Results`.
2. In the sheet, click **Extensions > Apps Script**.
3. Delete the starter code. Paste in all of `Code.gs`. Click **Save**.

### Step 2. Set the teacher password
1. In Apps Script, click the gear icon (**Project Settings**).
2. Scroll to **Script Properties** and click **Add script property**.
3. Property: `TEACHER_PASSWORD`. Value: the password you want. Click **Save script properties**.

The password lives only in Apps Script. It is not in any file on GitHub.

### Step 3. Deploy the web app
1. Click **Deploy > New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click **Deploy**. Approve the permissions (choose your account, then **Advanced > Go to project**).
5. Copy the **Web app URL**. It ends in `/exec`.

### Step 4. Connect the lab
1. Open `config.js`.
2. Paste the URL between the quotes: `ENDPOINT: "https://script.google.com/macros/s/.../exec"`.
3. Save.

### Step 5. Publish on GitHub Pages
1. Create a new repo, for example `arosenbaum993/matter-lab`.
2. Upload `index.html`, `teacher.html`, `content.js`, `lab.js`, `styles.css`, `config.js`, and this README.
3. Go to **Settings > Pages**. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the links are:
   - Students: `https://arosenbaum993.github.io/matter-lab/`
   - Teacher: `https://arosenbaum993.github.io/matter-lab/teacher.html`

### Step 6. Test it once
1. Open the student link. Sign in as `Test T.`, Period 1. Finish Week 1 Word Lab and submit.
2. Check the sheet. A `Results` tab should appear with one row.
3. Open the teacher link, enter the password, and score the written answer. The score saves to the sheet.
4. Delete the test row from the sheet.

## If you change Code.gs later
Use **Deploy > Manage deployments > pencil icon > Version: New version > Deploy**. This keeps the same URL. A brand new deployment makes a new URL, and you would have to update `config.js`.

## How it works for students
- Students type a first name and last initial and pick a period.
- Answers save on the Chromebook as they work. When a student locks in a station, the answers lock, the score and written work go to the sheet, and only then do they see feedback and a strong model answer.
- Answer choices and sort cards are shuffled the same way for every student, so the answer is not always "a."
- Paste is turned off in written answers.
- If the internet drops when a student submits, the submission waits on the device and sends the next time the lab opens.
- Progress lives on the device. A student who switches Chromebooks in the middle of a station starts that station over. Submitted stations are already in the sheet.
- The 🔊 buttons read text aloud using the Chromebook's built-in voice.

## How it works for the teacher
- **Students tab:** checked score for each station, plus a 0 to 3 box for every written answer. Click **View** to read the writing and see each task.
- **Most missed tab:** every task ranked from lowest to highest, with the Unit 5 test item it prepares for. Use this before the Friday quiz.
- **Week 5 readiness tab:** each student's Week 5 review results by standard element (a, b, c, d, f), lowest first, with anything under 60% flagged. S8P1.e shows as a separate bonus column.
- **Station map and rubric tab:** the writing rubric and the task-to-test-item map.
- **Download CSV** gives scores for the current filter.
