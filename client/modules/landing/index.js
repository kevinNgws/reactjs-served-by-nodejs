import React, { useEffect, useState } from 'react';
import { useCommonStyles } from '../../theme/functions';
import { createUseStyles } from 'react-jss';
import usePing from '../../state/ping/hooks/usePing';

const LandingView = () => {
  const useCustomStyles = createUseStyles(({ spacing, font, color, borderRadius, boxShadow, width }) => ({
    landingWrapper: {
      display: 'flex',
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      backgroundColor: color.blue,
    },
    xxLarge: {
      fontSize: font.size.xxl,
    },
  }));

  const commonStyles = useCommonStyles();
  const customStyles = useCustomStyles();
  const [ping, setPing] = usePing();

  useEffect(() => {
    setPing();
  }, []);

  useEffect(() => {
    console.log('updated ping: ', ping);
  }, [ping]);

  const content = (
    <div className={customStyles.landingWrapper}>
      <h1
        className={`${customStyles.xxLarge} ${commonStyles.marginBottomXs} ${commonStyles.marginBottomXs} ${commonStyles.textAlignCenter} ${commonStyles.colorWhite}`}
      >
        BOILER PLATE
      </h1>
    </div>
  );

  return content;
};

export default LandingView;
