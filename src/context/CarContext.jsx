import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  initializeAppStorage,
  readStorage,
  writeStorage,
} from '../utils/storage.js';
import { generateOrderId } from '../utils/calculations.js';

const CarContext = createContext(null);

export function CarProvider({ children }) {
  const [cars, setCars] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.CARS, []);
  });

  const [adminAddedCars, setAdminAddedCars] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, []);
  });

  const [requests, setRequests] = useState(() => {
    initializeAppStorage();
    return readStorage(STORAGE_KEYS.REQUESTS, []);
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CARS, cars);
  }, [cars]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, adminAddedCars);
  }, [adminAddedCars]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.REQUESTS, requests);
  }, [requests]);

  const addCar = useCallback((carInput, addedByAdmin = true) => {
    const newCar = {
      id: `car-${Date.now()}`,
      name: String(carInput.name).trim(),
      year: Number(carInput.year),
      dailyPrice: Number(carInput.dailyPrice),
      category: carInput.category,
      transmission: carInput.transmission || 'Avtomat',
      fuel: carInput.fuel || 'Benzin',
      seats: Number(carInput.seats) || 5,
      winterPackage: carInput.winterPackage !== false,
      status: carInput.status || 'Mavjud',
      image: String(carInput.image).trim(),
      shortDesc:
        carInput.shortDesc ||
        String(carInput.description || '').slice(0, 110).trim(),
      description: String(carInput.description).trim(),
      source: addedByAdmin ? 'admin' : 'client-approved',
      createdAt: new Date().toISOString(),
    };

    setCars((prev) => [newCar, ...prev]);
    if (addedByAdmin) {
      setAdminAddedCars((prev) => [newCar, ...prev]);
    }
    return newCar;
  }, []);

  const updateCar = useCallback((carId, updatedFields) => {
    setCars((prev) =>
      prev.map((car) => {
        if (car.id !== carId) return car;
        const nextDesc =
          updatedFields.description !== undefined
            ? String(updatedFields.description).trim()
            : car.description;
        return {
          ...car,
          ...updatedFields,
          year:
            updatedFields.year !== undefined
              ? Number(updatedFields.year)
              : car.year,
          dailyPrice:
            updatedFields.dailyPrice !== undefined
              ? Number(updatedFields.dailyPrice)
              : car.dailyPrice,
          description: nextDesc,
          shortDesc:
            updatedFields.shortDesc || nextDesc.slice(0, 110).trim(),
        };
      })
    );

    setAdminAddedCars((prev) =>
      prev.map((car) =>
        car.id === carId ? { ...car, ...updatedFields } : car
      )
    );
  }, []);

  const deleteCar = useCallback((carId) => {
    setCars((prev) => prev.filter((c) => c.id !== carId));
    setAdminAddedCars((prev) => prev.filter((c) => c.id !== carId));
  }, []);

  const submitCarProposal = useCallback((proposal) => {
    const newRequest = {
      id: generateOrderId('CAR'),
      type: 'car_submission',
      customerName: String(proposal.ownerName).trim(),
      customerEmail: proposal.ownerEmail || '',
      phone: String(proposal.phone).trim(),
      carName: String(proposal.name).trim(),
      carImage: String(proposal.image).trim(),
      year: Number(proposal.year),
      dailyPrice: Number(proposal.dailyPrice),
      category: proposal.category,
      description: String(proposal.description).trim(),
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };

    setRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  }, []);

  const createRentalOrder = useCallback(
    ({ customerName, customerEmail, phone, items, totalAmount }) => {
      const totalDays = items.reduce((sum, i) => sum + i.days, 0);
      const firstItem = items[0];
      const newRequest = {
        id: generateOrderId('ORD'),
        type: 'rental',
        customerName: String(customerName).trim(),
        customerEmail: customerEmail || '',
        phone: String(phone).trim(),
        items: items.map((item) => ({
          carId: item.car.id,
          carName: item.car.name,
          carImage: item.car.image,
          dailyPrice: item.car.dailyPrice,
          days: item.days,
          totalPrice: item.car.dailyPrice * item.days,
          year: item.car.year,
          category: item.car.category,
        })),
        carName:
          items.length === 1
            ? firstItem.car.name
            : `${firstItem.car.name} (+${items.length - 1} ta)`,
        carImage: firstItem.car.image,
        year: firstItem.car.year,
        dailyPrice: firstItem.car.dailyPrice,
        days: totalDays,
        totalAmount: Number(totalAmount),
        description: items
          .map((i) => `${i.car.name} (${i.days} kun)`)
          .join(', '),
        createdAt: new Date().toISOString(),
        status: 'Pending',
      };

      setRequests((prev) => [newRequest, ...prev]);
      return newRequest;
    },
    []
  );

  const approveRequest = useCallback(
    (requestId) => {
      const target = requests.find((r) => r.id === requestId);
      if (!target || target.status !== 'Pending') {
        return { success: false, reason: 'already-processed' };
      }

      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, status: 'Approved', processedAt: new Date().toISOString() }
            : r
        )
      );

      if (target.type === 'car_submission') {
        addCar(
          {
            name: target.carName,
            year: target.year,
            dailyPrice: target.dailyPrice,
            category: target.category,
            image: target.carImage,
            description: target.description,
            status: 'Mavjud',
            winterPackage: true,
          },
          false
        );
      }

      return { success: true, request: target };
    },
    [requests, addCar]
  );

  const rejectRequest = useCallback(
    (requestId) => {
      const target = requests.find((r) => r.id === requestId);
      if (!target || target.status !== 'Pending') {
        return { success: false };
      }
      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, status: 'Rejected', processedAt: new Date().toISOString() }
            : r
        )
      );
      return { success: true, request: target };
    },
    [requests]
  );

  const reloadCarsFromStorage = useCallback(() => {
    setCars(readStorage(STORAGE_KEYS.CARS, []));
    setAdminAddedCars(readStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, []));
    setRequests(readStorage(STORAGE_KEYS.REQUESTS, []));
  }, []);

  return (
    <CarContext.Provider
      value={{
        cars,
        adminAddedCars,
        requests,
        addCar,
        updateCar,
        deleteCar,
        submitCarProposal,
        createRentalOrder,
        approveRequest,
        rejectRequest,
        reloadCarsFromStorage,
      }}
    >
      {children}
    </CarContext.Provider>
  );
}

export function useCars() {
  const ctx = useContext(CarContext);
  if (!ctx) {
    throw new Error('useCars must be used within a CarProvider');
  }
  return ctx;
}

export default CarContext;
