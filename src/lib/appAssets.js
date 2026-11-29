import lidglowIcon from "../assets/images/apps/lidglow-icon.png";

export const appIcons = {
  lidglow: lidglowIcon,
};

export const fileType = (fileName) => fileName.split(".").pop().toUpperCase();
