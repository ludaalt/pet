type TodoCheckboxProps = {
  checked: boolean;
  handleComplete: () => void;
};

export const TodoCheckbox = ({
  checked,
  handleComplete,
}: TodoCheckboxProps) => {
  return <input type="checkbox" checked={checked} onChange={handleComplete} />;
};
