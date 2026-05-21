import CourseModel from '../../Models/CourseModel.js';

export default async function CreateCourseController(request, response) {
    try {
        const { code, name, description } = request.body;
        const errors = [];

        if (!code) {
            errors.push('code obrigatório!');
        }

        if (!name) {
            errors.push('name obrigatório!');
        }

        if (errors.length > 0) {
            return response.status(400).json({ error: errors });
        }

        const course = await CourseModel.create({ code, name, description });
        return response.status(201).json(course);
    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            return response.status(409).json({ error: 'Course code already exists' });
        }
        return response.status(500).json({ error: 'Internal server error' });
    }
}
