type TodoDeleteButtonProps = {
  id: number;
  handleDelete: (id: number) => void;
};

export const TodoDeleteButton = ({
  id,
  handleDelete,
}: TodoDeleteButtonProps) => {
  return <button onClick={() => handleDelete(id)}>x</button>;
};
