import React, { useState, useEffect } from 'react';
import { TextField, Button, Grid, Box, Alert } from '@mui/material';
import TodoItem from '../todoItem/TodoItem';
import { API_BASE_URL, getErrorMessage, getStoredToken, toUiTask } from '../../api';

const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState('');
    const [desc, setDesc] = useState('');
    const [requestError, setRequestError] = useState('');

    const fetchTasks = async () => {
        setRequestError('');

        try {
            const response = await fetch(`${API_BASE_URL}/tasks`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getStoredToken()}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                setTasks(data.map(toUiTask));
            } else {
                setRequestError(await getErrorMessage(response));
            }
        } catch (error) {
            setRequestError('Failed to fetch tasks. Please try again.');
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (title, taskDescription) => {
        const normalizedTitle = title.trim();

        if (!normalizedTitle) {
            return;
        }

        setRequestError('');

        try {
            const response = await fetch(`${API_BASE_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getStoredToken()}`,
                },
                body: JSON.stringify({ title: normalizedTitle, desc: taskDescription, marked_as_done: false }),
            });

            if (response.ok) {
                const newTask = toUiTask(await response.json());
                setTasks((prevTasks) => [...prevTasks, newTask]);
                setText('');
                setDesc('');
            } else {
                setRequestError(await getErrorMessage(response));
            }
        } catch (error) {
            setRequestError('Failed to create task. Please try again.');
        }
    };

    const deleteTask = async (id) => {
        setRequestError('');

        try {
            const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${getStoredToken()}`,
                },
            });

            if (response.ok) {
                setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
            } else {
                setRequestError(await getErrorMessage(response));
            }
        } catch (error) {
            setRequestError('Failed to delete task. Please try again.');
        }
    };

    const updateTask = async (id, updates) => {
        setRequestError('');

        const currentTask = tasks.find((task) => task.id === id);

        if (!currentTask) {
            return;
        }

        const payload = {
            title: updates.title ?? currentTask.title,
            desc: updates.desc ?? currentTask.desc,
            marked_as_done: updates.marked_as_done ?? currentTask.completed,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getStoredToken()}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setTasks((prevTasks) =>
                    prevTasks.map((task) => {
                        if (task.id !== id) {
                            return task;
                        }

                        return {
                            ...task,
                            title: payload.title,
                            desc: payload.desc,
                            completed: Boolean(payload.marked_as_done),
                        };
                    })
                );
            } else {
                setRequestError(await getErrorMessage(response));
            }
        } catch (error) {
            setRequestError('Failed to update task. Please try again.');
        }
    };

    const toggleCompleted = async (id, completed) => {
        await updateTask(id, { marked_as_done: completed });
    };

    return (
        <Grid container spacing={2}>
            <Grid item xs={12}>
                <Box sx={{
                    backgroundColor: 'rgba(7, 34, 62, 0.58)',
                    padding: '40px',
                    borderRadius: '10px',
                    marginBottom: '10px',
                }}>
                    <TextField
                        fullWidth
                        variant='filled'
                        label='Task'
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        InputProps={{
                            sx: {
                                color: 'white',
                                borderBottom: 'none',
                            },
                        }}
                        InputLabelProps={{
                            sx: {
                                color: 'white !important',
                                textDecoration: 'none',
                            },
                        }}
                        sx={{
                            marginBottom: '10px',
                            borderRadius: '5px',
                            border: '2px solid #69ccff',
                            '& .MuiFilledInput-root': {
                                backgroundColor: 'transparent',
                            },
                            '& .MuiFilledInput-underline:before': {
                                borderBottom: 'none !important',
                            },
                            '& .MuiFilledInput-underline:after': {
                                borderBottom: 'none !important',
                            },
                        }}
                    />

                    <TextField
                        fullWidth
                        variant='filled'
                        label='Description'
                        value={desc}
                        onChange={(event) => setDesc(event.target.value)}
                        InputProps={{
                            sx: {
                                color: 'white',
                                borderBottom: 'none',
                            },
                        }}
                        InputLabelProps={{
                            sx: {
                                color: 'white !important',
                                textDecoration: 'none',
                            },
                        }}
                        sx={{
                            marginBottom: '10px',
                            borderRadius: '5px',
                            border: '2px solid #69ccff',
                            '& .MuiFilledInput-root': {
                                backgroundColor: 'transparent',
                            },
                            '& .MuiFilledInput-underline:before': {
                                borderBottom: 'none !important',
                            },
                            '& .MuiFilledInput-underline:after': {
                                borderBottom: 'none !important',
                            },
                        }}
                    />

                    <Button
                        className='water-action-btn'
                        variant='contained'
                        color='primary'
                        onClick={() => addTask(text, desc)}
                        style={{
                            marginTop: '10px',
                            backgroundColor: '#2d9eea',
                            color: '#f2fbff',
                            fontWeight: 'bold',
                        }}
                    >
                        Add
                    </Button>
                </Box>
            </Grid>
            {requestError && (
                <Grid item xs={12}>
                    <Alert severity='error'>{requestError}</Alert>
                </Grid>
            )}
            <Grid item xs={12}>
                {tasks.map((task) => (
                    <TodoItem
                        key={task.id}
                        task={task}
                        deleteTask={deleteTask}
                        toggleCompleted={toggleCompleted}
                        updateTask={updateTask}
                    />
                ))}
            </Grid>
        </Grid>
    );
};

export default TodoList;
