import { CheckCircle } from 'lucide-react';

function Toast() {
  return (
    <div className="toast" id="toast">
      <CheckCircle style={{width:'20px',height:'20px'}} />
      <span id="toastMessage">Message sent successfully!</span>
    </div>
  );
}

export default Toast;
