let tasks = [];
let currentId = 1;

const findTaskIndex = (id) =>
    tasks.findIndex((task) => task.id === id);

export const getTasks = (req, res) => {
    res.status(200).json(tasks);
};

export const createTask = (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({
            message: "Task text is required"
        });
    }

    const task = {
        id: currentId++,
        text,
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
};

export const updateTask = (req, res) => {
    const id = parseInt(req.params.id);

    const index = findTaskIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { text, completed } = req.body;

    tasks[index] = {
        ...tasks[index],
        text: text || tasks[index].text,
        completed:
            completed !== undefined
                ? completed
                : tasks[index].completed
    };

    res.status(200).json(tasks[index]);
};

export const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);

    const index = findTaskIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(204).send();
};