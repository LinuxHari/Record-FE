import { toast as Toast} from "@/components/ui/toast";

type ToastProps = {
    title: string;
    description?: string;
    type: "success" | "error" | "info";
  };
  
const toast = ({title, description, type}: ToastProps) => {
    Toast.add({
        title,
        description,
        type,
    });
}

export default toast;