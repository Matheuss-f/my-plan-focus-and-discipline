import styled from 'styled-components';
import TableContainer from '@mui/material/TableContainer';
import { theme } from '../../styles/theme';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

type TaskTableCellProps = {
  $checked: boolean;
};

export const DeleteButton = styled.button`
  border: none;
  cursor: pointer;
  background-color: transparent;
`;

export const ContainerTable = styled(TableContainer)`
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  overflow-y: auto;
  max-height: 12rem;
  &::-webkit-scrollbar {
    width: 7px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.secondary};
    border-radius: 10px;
  }
`;

export const TasksTable = styled(Table)`
  min-width: 650px;
`;

export const TaskTableRow = styled(TableRow)`
  &:last-child td,
  &:last-child th {
    border: 0;
  }
  &:nth-of-type(odd) {
    background-color: '#FFFFFF';
  }
  &:nth-of-type(even) {
    background-color: '#F3F4F6';
  }
`;

export const TaskTableCell = styled(TableCell)<TaskTableCellProps>`
  && {
    text-decoration: ${({ $checked }) => ($checked ? 'line-through' : 'none')};
    color: ${({ $checked }) =>
      $checked ? theme.colors.textGray : theme.colors.text};
  }
`;
