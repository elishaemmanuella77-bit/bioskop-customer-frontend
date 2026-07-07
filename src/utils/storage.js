const CUSTOMER_KEY = "bioskop_customer";
const LAST_TRANSACTION_KEY = "bioskop_last_transaction";

export const getStoredCustomer = () => {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_KEY)) || null;
  } catch {
    return null;
  }
};

export const saveStoredCustomer = (customer) => {
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
};

export const clearStoredCustomer = () => {
  localStorage.removeItem(CUSTOMER_KEY);
};

export const getLastTransaction = () => {
  try {
    return JSON.parse(localStorage.getItem(LAST_TRANSACTION_KEY)) || null;
  } catch {
    return null;
  }
};

export const saveLastTransaction = (transaction) => {
  localStorage.setItem(LAST_TRANSACTION_KEY, JSON.stringify(transaction));
};
