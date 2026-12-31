import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createDonor, getDonors } from "../services/donorApi";

const DonorsContext = createContext(null);

export function DonorsProvider({ children }) {
  const [donors, setDonors] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      setDonors(await getDonors());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addDonor = useCallback(async (fields) => {
    const donor = await createDonor(fields);
    setDonors((list) => [donor, ...list]);
    return donor;
  }, []);

  return <DonorsContext value={{ donors, status, reload: load, addDonor }}>{children}</DonorsContext>;
}

export const useDonors = () => useContext(DonorsContext);
