import "../assets/css/global.css"
function InputFild({label,type,value,onChange,placeholder}) {
  return (
    <>
      <div className="input-group">
        <input type={type} value={value} onChange={onChange}placeholder={placeholder}/>
      </div>
    </>
  );
}

export default InputFild;