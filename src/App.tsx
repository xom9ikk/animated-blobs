import { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import ReactTooltip from 'react-tooltip';
import { SystemActions } from '@store/actions';
import { store } from '@store/configureStore';
import { useUtils } from '@use/utils';
import { Index } from './pages';

const { getRandomInt } = useUtils();

const Page = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SystemActions.addBlob());
    dispatch(SystemActions.setBackgroundSrc(`/svg/wave-${getRandomInt(0, 6)}.svg`));
  }, []);

  return (
    <>
      <Index />
      <ReactTooltip
        id="tooltip"
        place="top"
        effect="solid"
        multiline
        arrowColor="transparent"
        overridePosition={({ left, top }) => ({ left, top })}
      />
    </>
  );
};

export const App = () => (
  <Provider store={store}>
    <Page />
  </Provider>
);
