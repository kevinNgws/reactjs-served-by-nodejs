import React from "react";
import { useCommonStyles } from "../../theme/functions";
import Image from "../../assets/images/404.png";

const NotFoundView = () => {
  const commonStyles = useCommonStyles();

  return (
    <div
      className={`${commonStyles.columnFull} ${commonStyles.paddingDefault} ${commonStyles.justifyContentCenter} ${commonStyles.alignItemsCenter} ${commonStyles.fullHeight}`}
    >
      <img src={Image} width="40%" />
      <h3 className={`${commonStyles.marginBottomXs}`}>
        OOPS! PAGE NOT FOUND!
      </h3>
      <p className={`${commonStyles.marginTopXs}`}>
        It looks like you're trying to access a page has been removed or never
        even existed.
      </p>
    </div>
  );
};

export default NotFoundView;
