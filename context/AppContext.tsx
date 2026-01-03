'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import {
  Client,
  Appointment,
  FinancialRecord,
  KanbanTask,
  GlobalSettings,
} from '../types';

interface AppContextType {
  isAuthenticated: boolean;
  settings: GlobalSettings;
  clients: Client[];
  appointments: Appointment[];
  finances: FinancialRecord[];
  kanbanTasks: KanbanTask[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  setFinances: React.Dispatch<React.SetStateAction<FinancialRecord[]>>;
  setKanbanTasks: React.Dispatch<React.SetStateAction<KanbanTask[]>>;
  setSettings: React.Dispatch<React.SetStateAction<GlobalSettings>>;
  handleLogin: () => void;
  handleLogout: () => void;
  registerNewBooking: (
    clientData: { name: string; email: string; phone: string },
    appointmentData: { date: string; time: string },
  ) => Appointment;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize state with default values to avoid hydration mismatch
  const [settings, setSettings] = useState<GlobalSettings>({
    defaultPrice: 250,
    defaultDuration: 240,
  });
  const [clients, setClients] = useState<Client[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [finances, setFinances] = useState<FinancialRecord[]>([]);
  const [kanbanTasks, setKanbanTasks] = useState<KanbanTask[]>([]);

  // Load from localStorage on mount (client-side only)
  useEffect(() => {
    const savedAuth = localStorage.getItem('trigueira_auth') === 'true';
    setIsAuthenticated(savedAuth);

    const savedSettings = localStorage.getItem('trigueira_settings');
    if (savedSettings) setSettings(JSON.parse(savedSettings));

    const savedClients = localStorage.getItem('trigueira_clients');
    if (savedClients) {
      setClients(JSON.parse(savedClients));
    } else {
      setClients([
        {
          id: '1',
          name: 'Juliana Silva',
          address: 'Rio de Janeiro',
          phone: '21999999999',
          email: 'juliana@email.com',
          status: 'active',
          treatmentStage: 'Regular',
          lastSessionDate: '2024-01-15',
        },
      ]);
    }

    const savedAppointments = localStorage.getItem('trigueira_appointments');
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      setAppointments([
        {
          id: 'app-juliana-1',
          clientId: '1',
          date: tomorrowStr,
          time: '08:00',
          type: 'Box Braids',
          status: 'scheduled',
          price: 350,
          duration: 360,
        },
      ]);
    }

    const savedFinances = localStorage.getItem('trigueira_finances');
    if (savedFinances) setFinances(JSON.parse(savedFinances));

    const savedKanban = localStorage.getItem('trigueira_kanban');
    if (savedKanban) {
      setKanbanTasks(JSON.parse(savedKanban));
    } else {
      setKanbanTasks([
        { id: 'k1', title: 'Comprar Jumbo Roxo e Dourado', status: 'todo' },
        { id: 'k2', title: 'Repor pomada modeladora', status: 'doing' },
      ]);
    }

    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem('trigueira_clients', JSON.stringify(clients));
    localStorage.setItem(
      'trigueira_appointments',
      JSON.stringify(appointments),
    );
    localStorage.setItem('trigueira_finances', JSON.stringify(finances));
    localStorage.setItem('trigueira_kanban', JSON.stringify(kanbanTasks));
    localStorage.setItem('trigueira_settings', JSON.stringify(settings));
  }, [clients, appointments, finances, kanbanTasks, settings, isInitialized]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('trigueira_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('trigueira_auth');
  };

  const registerNewBooking = (
    clientData: { name: string; email: string; phone: string },
    appointmentData: { date: string; time: string },
  ) => {
    let existingClient = clients.find(
      (c) => c.email.toLowerCase() === clientData.email.toLowerCase(),
    );
    let clientId = '';

    if (!existingClient) {
      clientId = Date.now().toString();
      const newClient: Client = {
        id: clientId,
        name: clientData.name,
        email: clientData.email,
        phone: clientData.phone,
        address: 'A combinar',
        status: 'pending',
        treatmentStage: 'First Contact',
      };
      setClients((prev) => [...prev, newClient]);
    } else {
      clientId = existingClient.id;
    }

    const price = settings.defaultPrice;
    const duration = settings.defaultDuration;

    const newAppointment: Appointment = {
      id: `app-${Date.now()}`,
      clientId: clientId,
      date: appointmentData.date,
      time: appointmentData.time,
      type: 'Box Braids',
      status: 'scheduled',
      price: price,
      duration: duration,
    };

    setAppointments((prev) => [...prev, newAppointment]);

    const newFinancialRecord: FinancialRecord = {
      id: `f-${Date.now()}`,
      description: `Agendamento Online - ${clientData.name}`,
      amount: price,
      type: 'income',
      date: appointmentData.date,
      category: 'Serviço',
    };
    setFinances((prev) => [...prev, newFinancialRecord]);

    return newAppointment;
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        settings,
        clients,
        appointments,
        finances,
        kanbanTasks,
        setClients,
        setAppointments,
        setFinances,
        setKanbanTasks,
        setSettings,
        handleLogin,
        handleLogout,
        registerNewBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
