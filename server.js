const express = require("express");

const app = express();

app.use(express.json());

let students = [{
    id: 1,
    name: "Dev Gaur",
    age: 20,
    course: "B.Tech"
}];

// CREATE STUDENT
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.json(students);
});

// GET STUDENT BY ID
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// UPDATE STUDENT
app.put("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id == req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;

    res.json(student);
});

// DELETE STUDENT
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.json({
        message: "Student deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});