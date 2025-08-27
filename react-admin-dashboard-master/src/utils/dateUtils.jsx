
import { format } from 'date-fns';

export const formatDate = (dateStr) => {
  const dateObj = new Date(dateStr);
  return format(dateObj, 'dd MMM yyyy');
};