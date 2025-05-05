export const getUserCountry = async () => {
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    return data.currency; 
  } catch (error) {
    console.error('Error fetching user country:', error);
    return null;
  }
};