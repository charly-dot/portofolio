import React from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import BntLink from "./BntLink";
import { BiPhone } from "react-icons/bi";
const Links = ({ size = "md" }) => {
  return (
    <>
      <BntLink
        size={size}
        href="https://www.facebook.com/lanto.charly"
        icon={<FaFacebookF />}
      />

      <BntLink
        href="https://www.linkedin.com/in/lantotana-joseph-charly-2851452b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
        size={size}
        icon={<FaLinkedinIn />}
      />
      <BntLink
        size={size}
        href="https://github.com/charly-dot"
        icon={<BsGithub />}
      />
      <BntLink href="tel:+261345990241" icon={<BiPhone />} size="xl" />
    </>
  );
};

export default Links;
