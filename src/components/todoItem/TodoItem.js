import React, { useEffect, useState } from 'react';
import { Checkbox, Button, Typography, Grid, Box, TextField } from '@mui/material';

const TodoItem = ({ task, deleteTask, toggleCompleted, updateTask }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [desc, setDesc] = useState(task.desc || '');

    useEffect(() => {
        setTitle(task.title);
        setDesc(task.desc || '');
    }, [task.title, task.desc]);

    const handleChange = () => {
        toggleCompleted(task.id, !task.completed);
    };

    const handleSave = async () => {
        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            return;
        }

        await updateTask(task.id, {
            title: trimmedTitle,
            desc,
        });

        setIsEditing(false);
    };

    const handleCancel = () => {
        setTitle(task.title);
        setDesc(task.desc || '');
        setIsEditing(false);
    };

    return (
        <Box sx={{
            backgroundColor: 'rgba(7, 34, 62, 0.52)',
            padding: '10px',
            borderRadius: '10px',
            marginBottom: '10px',
        }}>
            <Grid container alignItems='center' spacing={2}>
                <Grid item>
                    <Checkbox
                        checked={task.completed}
                        onChange={handleChange}
                        color='primary'
                        sx={{
                            color: 'white',
                            transition: 'transform 0.2s ease',
                            '&:hover': {
                                transform: 'scale(1.08)',
                            },
                            '&.Mui-checked': {
                                color: '#63ceff',
                            },
                        }}
                    />
                </Grid>
                <Grid item xs>
                    {isEditing ? (
                        <>
                            <TextField
                                fullWidth
                                label='Task title'
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                size='small'
                                sx={{ marginBottom: '8px', backgroundColor: '#f7fdff', borderRadius: '4px' }}
                            />
                            <TextField
                                fullWidth
                                label='Description'
                                value={desc}
                                onChange={(event) => setDesc(event.target.value)}
                                size='small'
                                sx={{ backgroundColor: '#f7fdff', borderRadius: '4px' }}
                            />
                        </>
                    ) : (
                        <Typography
                            variant='body1'
                            sx={{
                                color: 'white',
                                textDecoration: task.completed ? 'line-through 1px red' : 'none',
                                overflowWrap: 'break-word',
                                '& .task': {
                                    fontWeight: 'bold',
                                    fontSize: '18px',
                                    color: '#7cd6ff',
                                },
                                '& .desc': {
                                    fontSize: '18px',
                                    color: '#ecf9ff',
                                },
                            }}
                        >
                            <span className='task'>{task.title}:</span>
                            <br />
                            <span className='desc'>{task.desc}</span>
                        </Typography>
                    )}
                </Grid>
                <Grid item>
                    {isEditing ? (
                        <>
                            <Button className='water-action-btn' variant='contained' color='success' onClick={handleSave} sx={{ marginRight: '6px' }}>
                                Save
                            </Button>
                            <Button className='water-action-btn' variant='contained' color='inherit' onClick={handleCancel} sx={{ marginRight: '6px' }}>
                                Cancel
                            </Button>
                        </>
                    ) : (
                        <Button className='water-action-btn' variant='contained' onClick={() => setIsEditing(true)} sx={{ marginRight: '6px', backgroundColor: '#2d9eea' }}>
                            Edit
                        </Button>
                    )}
                    <Button className='water-action-btn water-delete-btn' variant='contained' color='error' onClick={() => deleteTask(task.id)}>
                        X
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default TodoItem;
