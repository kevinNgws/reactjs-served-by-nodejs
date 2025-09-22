/**
 * Functions for creating styles
 */
import { createUseStyles } from "react-jss";
export const useCommonStyles = createUseStyles(
  ({ spacing, font, color, borderRadius, boxShadow, width }) => ({
    "@global": {
      html: {
        margin: 0,
        padding: 0,
        height: "100%",
        overflow: "hidden",
      },

      body: {
        margin: 0,
        padding: 0,
        height: "100%",
        color: color.grey700,
        fontFamily: font.family,
        fontSize: font.size.default,
        overflow: "hidden",

        "& *": {
          boxSizing: "border-box",
        },

        "& :disabled": {
          opacity: 0.2,
        },

        "& #root": {
          height: "100%",
          display: "flex",
          flexDirection: "column",
        },

        "& main": {
          flex: 1,
        },

        "& a": {
          color: color.primary500,
          textDecoration: "none",
        },

        "& button": {
          background: "transparent",
          border: "none",
          color: color.grey700,
          fontFamily: font.family,
          fontSize: font.size.default,
          cursor: "pointer",
        },

        "& .input": {
          display: "flex",
          alignItems: "center",
          paddingLeft: spacing.sm,
          paddingRight: spacing.sm,
          border: `1px solid ${color.grey400}`,
          borderRadius: borderRadius.sm,
          fontSize: font.size.default,
          background: color.white,
          height: "43px",

          "& input": {
            paddingTop: spacing.xs,
            paddingBottom: spacing.xs,
            border: "none",
            fontFamily: font.family.default,
            fontSize: font.size.default,
            background: color.white,
            width: "100%",

            "&:active, &:focus": {
              outline: "none",
              border: "none",
              color: color.grey700,
            },
          },
        },

        "& .checkbox": {
          width: "20px",
          height: "20px",
          padding: "3px",
          fontSize: font.size.xs,
          background: color.white,
          borderRadius: borderRadius.sm,
          color: color.white,
          transition: "all 0.2s ease-in-out",
          cursor: "pointer",

          "&.checked": {
            background: color.primary500,
            transition: "all 0.2s ease-in-out",
          },
        },

        "& .radio": {
          width: "20px",
          height: "20px",
          padding: "2px",
          fontSize: font.size.xs,
          background: color.white,
          borderRadius: borderRadius.xl,
          color: color.white,
          transition: "all 0.2s ease-in-out",
          cursor: "pointer",

          "&.checked": {
            border: `1px solid ${color.primary500}`,
            color: color.primary500,
            transition: "all 0.2s ease-in-out",
          },
        },

        "& .dropdown-input": {
          display: "flex",
          paddingTop: spacing.xs,
          paddingBottom: spacing.xs,
          paddingLeft: spacing.sm,
          paddingRight: spacing.sm,
          border: `1px solid ${color.grey400}`,
          borderRadius: borderRadius.sm,
          fontSize: font.size.default,
          fontFamily: font.family,
          position: "relative",
          cursor: "pointer",
          background: color.white,

          "& .dropdown-selected": {
            display: "flex",
            alignItems: "center",
            width: "100%",
            justifyContent: "space-between",
          },

          "& ul": {
            background: color.white,
            position: "absolute",
            padding: 0,
            margin: 0,
            opacity: 0,
            right: 0,
            borderRadius: borderRadius.sm,
            border: `1px solid ${color.grey300}`,
            transition: "opacity 0.2s ease-in-out",
            boxShadow: boxShadow.default,
            minWidth: "100%",
            visibility: "hidden",
            maxHeight: "240px",
            overflow: "auto",
            zIndex: -1,

            "&.show": {
              opacity: 1,
              bottom: "unset",
              visibility: "visible",
              zIndex: 10,
            },

            "& li": {
              listStyle: "none",
              paddingTop: spacing.sm,
              paddingBottom: spacing.sm,
              paddingLeft: spacing.default,
              paddingRight: spacing.default,
              transition: "all 0.2s ease-in-out",
              textAlign: "left",
              textTransform: "capitalize",

              "&:hover, &.active": {
                background: color.accent100,
              },
            },
          },
        },

        "& .calendar-input": {
          position: "relative",
          maxWidth: "300px",

          "& .calendar": {
            position: "absolute",
            border: `1px solid ${color.grey400}`,
            borderRadius: borderRadius.sm,
            background: color.white,
            paddingBottom: spacing.sm,
            top: 0,
            opacity: 0,
            boxShadow: boxShadow.default,
            visibility: "hidden",
            zIndex: 10,
            transition: "all 0.2s ease-in-out",
            padding: spacing.xs,

            "&.show": {
              top: "60px",
              opacity: 1,
              visibility: "visible",
            },
          },

          "& input": { cursor: "pointer" },

          "& .calendar-item": {
            width: "calc(100% / 7)",
            // minHeight: "42px",
            textAlign: "center",
            padding: "4px",
            transition: "all 0.2s ease-in-out",
            transitionProperty: "background, border-radius, border, color",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",

            "&.date": {
              cursor: "pointer",

              "&.current": {
                backgroundColor: color.primary300,
                borderRadius: borderRadius.lg,
              },

              "&.grey": {
                color: color.grey400,
                borderRadius: borderRadius.lg,
              },

              "&:hover": {
                backgroundColor: color.grey300,
                borderRadius: borderRadius.lg,
                color: color.grey700,

                "&.active": {
                  backgroundColor: color.grey300,
                },
              },

              "&.disabled": {
                color: color.grey300,
                cursor: "default",
                backgroundColor: "transparent",
              },

              "&.active": {
                color: color.primary500,
                borderRadius: borderRadius.lg,
                border: `1px solid ${color.primary500}`,
              },
            },
          },
        },
        "& .popup": {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0,
          zIndex: -999,
          transition: "all 0.2s ease-in-out",

          "&.show": {
            opacity: 1,
            zIndex: 999,
            transition: "all 0.2s ease-in-out",
          },

          "& .popup-overlay": {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(85,85,85,0.2)",
          },

          "& .popup-wrapper": {
            background: color.white,
            borderRadius: borderRadius.default,
            overflow: "hidden",
            maxWidth: "1000px",
            zIndex: 9999,

            "& .popup-header": {
              background: color.grey50,
              paddingTop: spacing.sm,
              paddingBottom: spacing.sm,
              paddingLeft: spacing.default,
              paddingRight: spacing.default,
              fontSize: font.size.default,
              fontWeight: "bold",

              "& .popup-close-btn": {
                background: "transparent",
                padding: 0,
                width: "auto",
                height: "auto",

                "&:hover": {
                  color: color.grey600,
                },
              },
            },

            "& .popup-content": {
              paddingTop: spacing.default,
              paddingBottom: spacing.default,
              paddingLeft: spacing.lg,
              paddingRight: spacing.lg,
              maxHeight: "80vh",
              overflowY: "auto",
            },
          },
        },

        "& table": {
          width: "100%",
          fontSize: font.size.sm,
          borderCollapse: "collapse",

          "& thead": {
            background: color.grey200,
          },

          "& tbody": {
            "& tr:not(:last-child)": {
              borderBottom: `1px solid ${color.grey300}`,
            },
          },

          "& td": {
            padding: spacing.xs,
          },
        },
      },
    },

    row: {
      display: "flex",
      flexDirection: "row",
    },

    rowFull: {
      extend: "row",
      width: "100%",
      flexWrap: "wrap",
    },

    column: {
      display: "flex",
      flexDirection: "column",
    },

    columnFull: {
      extend: "column",
      width: "100%",
    },

    divider: {
      background: color.accent200,
      border: "none",
      margin: 0,
    },

    dividerHorizontal: {
      extend: "divider",
      width: "100%",
      height: "1px",
    },

    dividerVertical: {
      extend: "divider",
      width: "1px",
      alignSelf: "normal",
    },

    container: {
      width: "100%",
      maxWidth: width.limit.default,
    },

    button: {
      extend: "row",
      paddingTop: spacing.sm,
      paddingBottom: spacing.sm,
      paddingLeft: spacing.default,
      paddingRight: spacing.default,
      borderRadius: borderRadius.sm,
      transition: "all 0.2s ease-in-out",
      border: "none",
      cursor: "pointer",
      fontSize: font.size.default,
      alignItems: "center",

      "&.primary": {
        color: color.white,
        background: color.primary500,

        "&.alt": {
          background: color.white,
          border: `1px solid ${color.primary500}`,
          color: color.primary500,
        },

        "&:hover, &.active": {
          background: color.primary600,
          color: color.white,
        },
      },

      "&.accent": {
        color: color.white,
        background: color.accent500,

        "&.alt": {
          background: color.white,
          border: `1px solid ${color.accent500}`,
          color: color.accent500,
        },

        "&:hover, &.active": {
          background: color.accent600,
          color: color.white,
        },
      },

      "&.grey": {
        color: color.grey700,
        background: color.grey300,

        "&.alt": {
          background: color.white,
          border: `1px solid ${color.grey700}`,
          color: color.grey700,
        },

        "&:hover, &.active": {
          background: color.grey400,
          color: color.grey700,
        },
      },

      "&.white": {
        color: color.grey700,
        background: color.white,

        "&.alt": {
          background: color.white,
          border: `1px solid ${color.grey700}`,
          color: color.grey700,
        },

        "&:hover, &.active": {
          background: color.primary300,
          color: color.grey700,
        },
      },

      "&.text-primary": {
        color: color.primary500,

        "&:hover, &.active": {
          color: color.primary600,
        },
      },

      "&.text-accent": {
        color: color.accent300,

        "&:hover, &.active": {
          color: color.accent400,
        },
      },

      "&.text-white": {
        color: color.white,

        "&:hover, &.active": {
          color: color.grey200,
        },
      },

      "&.small": {
        paddingTop: spacing.xs,
        paddingBottom: spacing.xs,
        paddingLeft: spacing.sm,
        paddingRight: spacing.sm,
      },

      "&.circle": {
        width: 40,
        height: 40,
        padding: spacing.sm,
        borderRadius: borderRadius.xl,
        alignItems: "center",
        justifyContent: "center",

        "&.small": {
          width: 30,
          height: 30,
          padding: spacing.xs,
          fontsize: font.size.sm,
        },
      },
    },

    toggleButton: {
      width: "44px",
      height: "24px",
      display: "flex",
      justifyContent: "flex-start",
      padding: "2px",
      background: color.white,
      boxShadow: boxShadow.inset,
      position: "relative",
      borderRadius: borderRadius.lg,
      transition: "all 0.2s ease-in-out",

      "& .toggler": {
        width: "20px",
        height: "20px",
        right: "22px",
        position: "absolute",
        borderRadius: borderRadius.lg,
        boxShadow: boxShadow.default,
        transition: "right 0.2s ease-in-out",
      },

      "&.primary": {
        "& .toggler": {
          background: color.primary500,
        },
      },
      "&.accent": {
        "& .toggler": {
          background: color.accent500,
        },
      },
      "&.grey": {
        "& .toggler": {
          background: color.grey400,
        },
      },
      "&.white": {
        "& .toggler": {
          background: color.grey400,
        },
      },

      "&.active": {
        "& .toggler": {
          right: "2px",
          transition: "right 0.2s ease-in-out",
        },

        "&.primary": {
          "& .toggler": {
            background: color.white,
          },

          background: color.primary500,
        },

        "&.accent": {
          "& .toggler": {
            background: color.white,
          },

          background: color.accent500,
        },

        "&.grey": {
          "& .toggler": {
            background: color.grey700,
          },

          background: color.grey300,
        },

        "&.white": {
          "& .toggler": {
            background: color.grey700,
          },

          background: color.white,
        },
      },
    },

    dropdownMenu: {
      background: color.white,
      position: "absolute",
      padding: 0,
      margin: 0,
      opacity: 0,
      borderRadius: borderRadius.sm,
      border: `1px solid ${color.grey300}`,
      transition: "all 0.2s ease-in-out",
      boxShadow: boxShadow.default,
      minWidth: "100%",
      right: 0,
      top: "120%",
      visibility: "hidden",

      "&.show": {
        opacity: 1,
        visibility: "visible",
      },

      "& li": {
        listStyle: "none",
        paddingTop: spacing.sm,
        paddingBottom: spacing.sm,
        paddingLeft: spacing.default,
        paddingRight: spacing.default,
        transition: "all 0.2s ease-in-out",
        textAlign: "left",
        textTransform: "capitalize",

        "&:hover": {
          background: color.accent100,
        },
      },
    },

    avatar: {
      width: "40px",
      height: "40px",
      borderRadius: borderRadius.lg,
    },

    noPadding: {
      padding: 0,
    },

    paddingRightXl: {
      paddingRight: spacing.xl,
    },

    paddingRightLg: {
      paddingRight: spacing.lg,
    },

    paddingRightDefault: {
      paddingRight: spacing.default,
    },

    paddingRightSm: {
      paddingRight: spacing.sm,
    },

    paddingRightXs: {
      paddingRight: spacing.xs,
    },

    paddingLeftXl: {
      paddingLeft: spacing.xl,
    },

    paddingLeftLg: {
      paddingLeft: spacing.lg,
    },

    paddingLeftDefault: {
      paddingLeft: spacing.default,
    },

    paddingLeftSm: {
      paddingLeft: spacing.sm,
    },

    paddingLeftXs: {
      paddingLeft: spacing.xs,
    },

    paddingTopXl: {
      paddingTop: spacing.xl,
    },

    paddingTopLg: {
      paddingTop: spacing.lg,
    },

    paddingTopDefault: {
      paddingTop: spacing.default,
    },

    paddingTopSm: {
      paddingTop: spacing.sm,
    },

    paddingTopXs: {
      paddingTop: spacing.xs,
    },

    paddingBottomXl: {
      paddingBottom: spacing.xl,
    },

    paddingBottomLg: {
      paddingBottom: spacing.lg,
    },

    paddingBottomDefault: {
      paddingBottom: spacing.default,
    },

    paddingBottomSm: {
      paddingBottom: spacing.sm,
    },

    paddingBottomXs: {
      paddingBottom: spacing.xs,
    },

    paddingXl: {
      padding: spacing.xl,
    },

    paddingLg: {
      padding: spacing.lg,
    },

    paddingDefault: {
      padding: spacing.default,
    },

    paddingSm: {
      padding: spacing.sm,
    },

    paddingXs: {
      padding: spacing.xs,
    },

    paddingVerticalXl: {
      paddingTop: spacing.xl,
      paddingBottom: spacing.xl,
    },

    paddingVerticalLg: {
      paddingTop: spacing.lg,
      paddingBottom: spacing.lg,
    },

    paddingVerticalDefault: {
      paddingTop: spacing.default,
      paddingBottom: spacing.default,
    },

    paddingVerticalSm: {
      paddingTop: spacing.sm,
      paddingBottom: spacing.sm,
    },

    paddingVerticalXs: {
      paddingTop: spacing.xs,
      paddingBottom: spacing.xs,
    },

    paddingHorizontalXl: {
      paddingLeft: spacing.xl,
      paddingRight: spacing.xl,
    },

    paddingHorizontalLg: {
      paddingLeft: spacing.lg,
      paddingRight: spacing.lg,
    },

    paddingHorizontalDefault: {
      paddingLeft: spacing.default,
      paddingRight: spacing.default,
    },

    paddingHorizontalSm: {
      paddingLeft: spacing.sm,
      paddingRight: spacing.sm,
    },

    paddingHorizontalXs: {
      paddingLeft: spacing.xs,
      paddingRight: spacing.xs,
    },

    marginRightXl: {
      marginRight: spacing.xl,
    },

    marginRightLg: {
      marginRight: spacing.lg,
    },

    marginRightDefault: {
      marginRight: spacing.default,
    },

    marginRightSm: {
      marginRight: spacing.sm,
    },

    marginRightXs: {
      marginRight: spacing.xs,
    },

    marginLeftXl: {
      marginLeft: spacing.xl,
    },

    marginLeftLg: {
      marginLeft: spacing.lg,
    },

    marginLeftDefault: {
      marginLeft: spacing.default,
    },

    marginLeftSm: {
      marginLeft: spacing.sm,
    },

    marginLeftXs: {
      marginLeft: spacing.xs,
    },

    marginTopXl: {
      marginTop: spacing.xl,
    },

    marginTopLg: {
      marginTop: spacing.lg,
    },

    marginTopDefault: {
      marginTop: spacing.default,
    },

    marginTopSm: {
      marginTop: spacing.sm,
    },

    marginTopXs: {
      marginTop: spacing.xs,
    },

    marginBottomXl: {
      marginBottom: spacing.xl,
    },

    marginBottomLg: {
      marginBottom: spacing.lg,
    },

    marginBottomDefault: {
      marginBottom: spacing.default,
    },

    marginBottomSm: {
      marginBottom: spacing.sm,
    },

    marginBottomXs: {
      marginBottom: spacing.xs,
    },

    marginXl: {
      margin: spacing.xl,
    },

    marginLg: {
      margin: spacing.lg,
    },

    marginDefault: {
      margin: spacing.default,
    },

    marginSm: {
      margin: spacing.sm,
    },

    marginXs: {
      margin: spacing.xs,
    },

    marginVerticalXl: {
      marginTop: spacing.xl,
      marginBottom: spacing.xl,
    },

    marginVerticalLg: {
      marginTop: spacing.lg,
      marginBottom: spacing.lg,
    },

    marginVerticalDefault: {
      marginTop: spacing.default,
      marginBottom: spacing.default,
    },

    marginVerticalSm: {
      marginTop: spacing.sm,
      marginBottom: spacing.sm,
    },

    marginVerticalXs: {
      marginTop: spacing.xs,
      marginBottom: spacing.xs,
    },

    marginHorizontalXl: {
      marginLeft: spacing.xl,
      marginRight: spacing.xl,
    },

    marginHorizontalLg: {
      marginLeft: spacing.lg,
      marginRight: spacing.lg,
    },

    marginHorizontalDefault: {
      marginLeft: spacing.default,
      marginRight: spacing.default,
    },

    marginHorizontalSm: {
      marginLeft: spacing.sm,
      marginRight: spacing.sm,
    },

    marginHorizontalXs: {
      marginLeft: spacing.xs,
      marginRight: spacing.xs,
    },

    noMargin: {
      margin: 0,
    },

    noMarginRight: {
      marginRight: 0,
    },

    noMarginLeft: {
      marginLeft: 0,
    },

    noMarginTop: {
      marginTop: 0,
    },

    noMarginBottom: {
      marginBottom: 0,
    },

    flexGrow: {
      flex: 1,
    },

    justifyContentStart: {
      justifyContent: "flex-start",
    },

    justifyContentCenter: {
      justifyContent: "center",
    },

    justifyContentSpaceBetween: {
      justifyContent: "space-between",
    },

    justifyContentEnd: {
      justifyContent: "flex-end",
    },

    alignItemsCenter: {
      alignItems: "center",
    },

    alignItemsFlexStart: {
      alignItems: "flex-start",
    },

    noWrap: {
      flexWrap: "nowrap",
    },

    overflowYauto: {
      overflowY: "auto",
    },

    overflowYauto: {
      overflowY: "auto",
    },

    fullHeight: {
      height: "100%",
    },

    fullWidth: {
      width: "100%",
    },

    widthAuto: {
      width: "auto",
    },

    heightAuto: {
      height: "auto",
    },

    positionRelative: {
      position: "relative",
    },

    textAlignRight: {
      textAlign: "right",
    },

    textAlignCenter: {
      textAlign: "center",
    },

    textAlignLeft: {
      textAlign: "left",
    },

    colorWhite: {
      color: color.white,
    },

    colorRed: {
      color: color.red,
    },

    colorAccent300: {
      color: color.accent300,
    },

    colorGrey400: {
      color: color.grey400,
    },

    fontBold: {
      fontWeight: "bold",
    },

    textSmall: {
      fontSize: font.size.sm,
    },

    cursorPointer: {
      cursor: "pointer",
    },

    header: {
      paddingTop: spacing.xs,
      paddingBottom: spacing.xs,
      paddingLeft: spacing.default,
      paddingRight: spacing.default,
      justifyContent: "space-between",
      alignItems: "center",
      background: color.white,
      boxShadow: "0px 2px 2px rgba(0,0,0,0.1)",
      zIndex: 2,

      "& a": {
        color: color.grey700,
        paddingLeft: spacing.default,
        paddingRight: spacing.default,
      },
    },

    headerInvert: {
      extend: "header",
      justifyContent: "space-between",
      background: color.primary600,
    },

    headerLogoWrapper: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },

    headerLogo: {
      maxWidth: "100px",
    },

    footer: {
      paddingTop: spacing.default,
      paddingBottom: spacing.default,
      paddingLeft: spacing.default,
      paddingRight: spacing.default,
      background: color.accent500,
      color: color.white,
      justifyContent: "center",
      alignItems: "center",

      "& a": {
        color: color.white,
        paddingLeft: spacing.default,
        paddingRight: spacing.default,
      },
    },

    wrapper: {
      background: color.grey200,
    },

    dashboardWrapper: {
      background: color.white,
    },

    dashboardContentWrapper: {
      overflowY: "auto",
      height: "calc(100vh - 64px)",
    },
    sidebar: {
      background: color.white,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "all 0.2s ease-in-out",
      boxShadow: boxShadow.default,
      zIndex: 1,

      "& .sidebar-button": {
        width: "100%",
        textAlign: "left",
        borderRadius: 0,

        "& span": {
          marginLeft: "-300px",
          opacity: 0,
          transition: "all 0.2s ease-in-out",
        },
      },

      "&.expanded": {
        width: "300px",
        transition: "all 0.2s ease-in-out",

        "& .sidebar-button": {
          width: "100%",
          textAlign: "left",
          borderRadius: 0,

          "& span": {
            opacity: 1,
            marginLeft: spacing.default,
            transition: "all 0.2s ease-in-out",
          },
        },
      },
    },
    sidebarActive: {
      background: `${color.primary300}!important`,
      borderLeft: `3px solid ${color.primary500}`,
    },
  })
);
