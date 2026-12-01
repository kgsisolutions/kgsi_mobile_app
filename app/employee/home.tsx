import { useSession } from "../../lib/session";
import EmployeeOfficeScreen from "../../screens/EmployeeOfficeScreen";
import EmployeeWfhScreen from "../../screens/EmployeeWfhScreen";

export default function EmployeeHome() {
  const { session } = useSession();
  // TODO: the server tells us if WFH is approved for today (GET /attendance/today)
  return session?.wfh ? <EmployeeWfhScreen /> : <EmployeeOfficeScreen />;
}
