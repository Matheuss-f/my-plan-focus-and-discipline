import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useContext, useState } from 'react';
import { TasksContext } from '../../contexts/tasksContext';
import { theme } from '../../styles/theme';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  DeleteButton,
  ContainerTable,
  TasksTable,
  TaskTableRow,
  TaskTableCell,
} from './styles';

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
    <ContainerTable>
      <TasksTable aria-label="simple table">
        <TableBody>
          {dataTable.map((row) => (
            <TaskTableRow key={row.taskName}>
              <TableCell padding="checkbox">
                <Checkbox
                  icon={<RadioButtonUncheckedIcon />}
                  checkedIcon={<CheckCircleIcon />}
                  onChange={() => onCheck(row.id)}
                  checked={checkedTasks.includes(row.id)}
                />
              </TableCell>
              <TaskTableCell
                component="th"
                scope="row"
                $checked={checkedTasks.includes(row.id)}
              >
                {row.taskName}
              </TaskTableCell>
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
            </TaskTableRow>
          ))}
        </TableBody>
      </TasksTable>
    </ContainerTable>
  );
}

export default TableListTasks;
