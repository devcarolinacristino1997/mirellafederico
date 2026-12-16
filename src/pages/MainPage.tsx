
import CountDown from '../editorialComponents/Countdown/CountDown';
import Hero from '../editorialComponents/Hero/Hero';
import TextImage from '../editorialComponents/TextImage/TextImage';
import WeddingList from '../editorialComponents/WeddingList/WeddingList';
import Rspv from '../editorialComponents/Rspv/Rspv';
import Thanks from '../editorialComponents/Thanks/Thanks';
import Header from '../microComponents/Header/Header';
import Contacts from '../editorialComponents/Contacts/Contacts';

function MainPage() {
  return (
    <>
      <Header />
      <Hero />
      <CountDown />
      <TextImage location="ceremony" />
      <TextImage location="reception" />
      <WeddingList />
      <Rspv />
      <Thanks />
      <Contacts />
    </>
  );
}

export default MainPage;