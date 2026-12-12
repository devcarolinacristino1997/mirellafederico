
import CountDown from '../editorialComponents/CountDown';
import Hero from '../editorialComponents/Hero';
import TextImage from '../editorialComponents/TextImage';
import WeddingList from '../editorialComponents/WeddingList';
import Rspv from '../editorialComponents/Rspv';
import Thanks from '../editorialComponents/Thanks';
import Header from '../microComponents/Header/Header';
import Contacts from '../editorialComponents/Contacts';

function MainPage() {
  return (
    <>
      <Header />
      <Hero/>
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