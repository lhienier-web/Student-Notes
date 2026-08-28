/* =================================
   STUDENT DATA
================================= */

// Get saved students from localStorage

let students = JSON.parse(
    localStorage.getItem("students")
) || [

    {
        id: 1,
        name: "Juan Dela Cruz",
        course: "BSIT",
        notes: "Good in programming."
    },

    {
        id: 2,
        name: "Maria Santos",
        course: "BSIS",
        notes: "Needs improvement in math."
    },

    {
        id: 3,
        name: "John Reyes",
        course: "BSCS",
        notes: "Excellent in databases."
    }

];


// Currently edited student

let editingStudentId = null;


/* =================================
   HTML ELEMENTS
================================= */

const tableBody =
    document.getElementById("studentTableBody");

const searchInput =
    document.getElementById("searchInput");

const studentCount =
    document.getElementById("studentCount");

const modal =
    document.getElementById("studentModal");

const modalTitle =
    document.getElementById("modalTitle");

const studentForm =
    document.getElementById("studentForm");

const studentName =
    document.getElementById("studentName");

const studentCourse =
    document.getElementById("studentCourse");

const studentNotes =
    document.getElementById("studentNotes");


/* =================================
   SAVE DATA
================================= */

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


/* =================================
   DISPLAY STUDENTS
================================= */

function displayStudents(studentList = students) {

    tableBody.innerHTML = "";


    // No students

    if (studentList.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="empty-message"
                >
                    No students found.
                </td>
            </tr>
        `;

        studentCount.textContent =
            "Showing 0 students";

        return;
    }


    // Create rows

    studentList.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${student.id}
            </td>

            <td class="student-name">
                ${escapeHTML(student.name)}
            </td>

            <td>
                ${escapeHTML(student.course)}
            </td>

            <td>
                ${escapeHTML(student.notes || "—")}
            </td>

            <td>

                <div class="actions">

                    <button
                        class="edit-btn"
                        onclick="editStudent(${student.id})"
                        title="Edit student"
                    >
                        ✎
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteStudent(${student.id})"
                        title="Delete student"
                    >
                        🗑
                    </button>

                </div>

            </td>
        `;

        tableBody.appendChild(row);

    });


    studentCount.textContent =
        `Showing ${studentList.length} of ${students.length} students`;

}


/* =================================
   SEARCH
================================= */

searchInput.addEventListener(
    "input",
    function() {

        const searchText =
            searchInput.value
                .toLowerCase()
                .trim();


        const filteredStudents =
            students.filter(function(student) {

                return student.name
                    .toLowerCase()
                    .includes(searchText);

            });


        displayStudents(filteredStudents);

    }
);


/* =================================
   OPEN ADD MODAL
================================= */

function openAddModal() {

    editingStudentId = null;

    modalTitle.textContent =
        "Add Student";

    studentForm.reset();

    modal.classList.add("active");

    studentName.focus();

}


/* =================================
   CLOSE MODAL
================================= */

function closeModal() {

    modal.classList.remove("active");

    studentForm.reset();

    editingStudentId = null;

}


/* =================================
   EDIT STUDENT
================================= */

function editStudent(id) {

    const student =
        students.find(function(student) {

            return student.id === id;

        });


    if (!student) {
        return;
    }


    editingStudentId = id;


    modalTitle.textContent =
        "Edit Student";


    studentName.value =
        student.name;

    studentCourse.value =
        student.course;

    studentNotes.value =
        student.notes;


    modal.classList.add("active");

    studentName.focus();

}


/* =================================
   SAVE / UPDATE STUDENT
================================= */

studentForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            studentName.value.trim();

        const course =
            studentCourse.value;

        const notes =
            studentNotes.value.trim();


        // Validate

        if (!name || !course) {

            alert(
                "Please enter the student's name and course."
            );

            return;

        }


        /* =============================
           UPDATE EXISTING STUDENT
        ============================= */

        if (editingStudentId !== null) {

            const student =
                students.find(function(student) {

                    return student.id === editingStudentId;

                });


            if (student) {

                student.name = name;

                student.course = course;

                student.notes = notes;

            }

        }


        /* =============================
           ADD NEW STUDENT
        ============================= */

        else {

            const newStudent = {

                id: getNextId(),

                name: name,

                course: course,

                notes: notes

            };


            students.push(newStudent);

        }


        // Save

        saveStudents();


        // Refresh table

        displayStudents();


        // Close modal

        closeModal();

    }
);


/* =================================
   DELETE STUDENT
================================= */

function deleteStudent(id) {

    const student =
        students.find(function(student) {

            return student.id === id;

        });


    if (!student) {
        return;
    }


    const confirmed =
        confirm(
            `Are you sure you want to delete ${student.name}?`
        );


    if (!confirmed) {
        return;
    }


    students =
        students.filter(function(student) {

            return student.id !== id;

        });


    saveStudents();

    displayStudents();

}


/* =================================
   GENERATE NEXT ID
================================= */

function getNextId() {

    if (students.length === 0) {
        return 1;
    }


    return Math.max(
        ...students.map(function(student) {

            return student.id;

        })
    ) + 1;

}


/* =================================
   SECURITY
   Prevent HTML injection
================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
================================= */

modal.addEventListener(
    "click",
    function(event) {

        if (event.target === modal) {

            closeModal();

        }

    }
);


/* =================================
   ESC KEY CLOSES MODAL
================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeModal();

        }

    }
);


/* =================================
   INITIAL DISPLAY
================================= */

displayStudents();

