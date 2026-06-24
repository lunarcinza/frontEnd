import "../assets/css/global.css"
function InputFild({label,type,value,onChange,placeholder,name,id}) {
  return (
    <div className="input-group">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        name={name}
        id={id}
      />
    </div>
  );
}

export default InputFild;