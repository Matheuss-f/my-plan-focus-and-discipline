import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  taskName: string,
  taskCategories: string,
  taskStatus: string,
) {
  return { taskName, taskCategories, taskStatus };
}

const rows = [
  createData('Treinar', 'Academia', 'Pendente'),
  createData('Médico', 'Saúde', 'Concluído'),
  createData('Trabalhar', 'Trabalho', 'Em andamento'),
];

function TableListTasks() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.taskName}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.taskName}
              </TableCell>
              <TableCell align="right">{row.taskCategories}</TableCell>
              <TableCell align="right">{row.taskStatus}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableListTasks;
