/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import Select, { SingleValue, ActionMeta } from "react-select";

interface Option {
  label: string;
  value: string;
}

interface ClientOnlySelectProps {
  options: Option[];
  value: Option;
  onChange: (option: Option) => void;
  className?: string;
}

const ClientOnlySelect: React.FC<ClientOnlySelectProps> = ({
  options,
  value,
  onChange,
  className,
}) => {
  return (
    <Select
      options={options}
      value={value}
      onChange={(
        newValue: SingleValue<Option>,
        _actionMeta: ActionMeta<Option>
      ) => {
        if (newValue) {
          onChange(newValue);
        }
      }}
      className={className}
      classNamePrefix="react-select"
    />
  );
};

export default ClientOnlySelect;
