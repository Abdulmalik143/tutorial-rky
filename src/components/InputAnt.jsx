import { Input } from 'antd';

// يستقبل كل props ويمرّرها للـ Input الداخلي (value, onChange, ...)
const InputAnt = (props) => <Input placeholder="اكتب رسالتك هنا" {...props} />;

export default InputAnt;
