import React, { useState } from 'react';
import LessonForm from '../components/LessonForm';

const LessonsPage = () => {
    const [lessons, setLessons] = useState([]);
    const [currentLesson, setCurrentLesson] = useState(null);

    const handleSubmit = (lesson) => {
        if (currentLesson) {
            setLessons(lessons.map(l => (l.title === currentLesson.title ? lesson : l)));
        } else {
            setLessons([...lessons, lesson]);
        }
        setCurrentLesson(null);
    };

    const handleEdit = (lesson) => {
        setCurrentLesson(lesson);
    };

    const handleDelete = (title) => {
        setLessons(lessons.filter(lesson => lesson.title !== title));
    };

    return (
        <div className="lessons-page">
            <h1>Lessons</h1>
            <LessonForm lesson={currentLesson} onSubmit={handleSubmit} onCancel={() => setCurrentLesson(null)} />
            <ul>
                {lessons.map((lesson, index) => (
                    <li key={index}>
                        <h2>{lesson.title}</h2>
                        <p>{lesson.content}</p>
                        <button onClick={() => handleEdit(lesson)}>Edit</button>
                        <button onClick={() => handleDelete(lesson.title)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LessonsPage;