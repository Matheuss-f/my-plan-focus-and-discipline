import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useContext, useState } from 'react';
import { TasksContext } from '../../contexts/tasksContext';
import { theme } from '../../styles/theme';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { DeleteButton } from './styles';

function TableListTasks() {
  const { dataTable } = useContext(TasksContext)!;
  const [checkedTasks, setCheckedTasks] = useState<string[]>([]);

  const onCheck = (id: string) => {
    setCheckedTasks((prevTasks) =>
      prevTasks.includes(id)
        ? prevTasks.filter((taskId) => taskId !== id)
        : [...prevTasks, id],
    );
  };

  return (
    <TableContainer
      component={Paper}
      sx={{
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
        borderRadius: '12px',
        overflowY: 'auto',
        maxHeight: '12rem',
        '&::-webkit-scrollbar': {
          width: '7px',
        },

        '&::-webkit-scrollbar-thumb': {
          background: `${theme.colors.secondary}`,
          borderRadius: '10px',
        },
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableBody>
          {dataTable.map((row) => (
            <TableRow
              key={row.taskName}
              sx={{
                '&:last-child td, &:last-child th': { border: 0 },
                '&:nth-of-type(odd)': {
                  backgroundColor: '#FFFFFF',
                },
                '&:nth-of-type(even)': {
                  backgroundColor: '#F3F4F6',
                },
              }}
            >
              <TableCell padding="checkbox">
                <Checkbox
                  icon={<RadioButtonUncheckedIcon />}
                  checkedIcon={<CheckCircleIcon />}
                  onChange={() => onCheck(row.id)}
                  checked={checkedTasks.includes(row.id)}
                />
              </TableCell>
              <TableCell
                component="th"
                scope="row"
                sx={{
                  textDecoration: checkedTasks.includes(row.id)
                    ? 'line-through'
                    : 'none',
                  color: checkedTasks.includes(row.id)
                    ? `${theme.colors.textGray}`
                    : `${theme.colors.text}`,
                }}
              >
                {row.taskName}
              </TableCell>
              <TableCell align="right">{row.taskCategories}</TableCell>
              <TableCell align="right">{row.taskStatus}</TableCell>
              <TableCell
                align="right"
                sx={{
                  display: 'flex',
                  gap: 1,
                }}
              >
                <DeleteButton>
                  <DeleteIcon
                    sx={{
                      color: `${theme.colors.danger}`,
                      fontSize: '20px',
                    }}
                  />
                </DeleteButton>
                <DeleteButton>
                  <EditIcon
                    sx={{
                      color: `${theme.colors.textSecondary}`,
                      fontSize: '20px',
                    }}
                  />
                </DeleteButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableListTasks;
