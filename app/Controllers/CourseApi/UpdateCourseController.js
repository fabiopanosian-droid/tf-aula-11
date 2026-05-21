import CourseModel from '../../Models/CourseModel.js';

export default async function UpdateCourseController(request, response) {
    try {
        const { id } = request.params;
        const { code, name, description } = request.body;

        if (!code || !name) {
            return response.status(400).json({ error: 'Code and name are required' });
        }

        const course = await CourseModel.findByPk(id);
        if (!course) {
            return response.status(404).json({ error: 'Course not found' });
        }

        course.code = code;
        course.name = name;
        course.description = description;

        await course.save();
        return response.json(course);
    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            return response.status(409).json({ error: 'Course code already exists' });
        }
        return response.status(500).json({ error: 'Internal server error' });
    }
}
