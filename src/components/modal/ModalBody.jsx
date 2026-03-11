export function ModalBody({ className = "", children, style = {} }) {
  return (
    <div className={"lds-modal-body " + className} style={style}>
      {children}
    </div>
  );
}
