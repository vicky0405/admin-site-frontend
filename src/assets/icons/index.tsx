export const MailIcon = ({
  width = 17,
  height = 13,
  fill = "black",
  fillOpacity = 0.3,
  className = "",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 17 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1.59375 0C0.713867 0 0 0.713867 0 1.59375C0 2.09512 0.235742 2.5666 0.6375 2.86875L7.8625 8.2875C8.24102 8.56973 8.75898 8.56973 9.1375 8.2875L16.3625 2.86875C16.7643 2.5666 17 2.09512 17 1.59375C17 0.713867 16.2861 0 15.4062 0H1.59375ZM0 3.71875V10.625C0 11.7971 0.95293 12.75 2.125 12.75H14.875C16.0471 12.75 17 11.7971 17 10.625V3.71875L9.775 9.1375C9.01797 9.70527 7.98203 9.70527 7.225 9.1375L0 3.71875Z"
        fill={fill}
        fillOpacity={fillOpacity}
      />
    </svg>
  );
};

export const LockIcon = ({
  width = 18,
  height = 18,
  fill = "black",
  fillOpacity = 0.3,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.78571 5.625V7.5H12.2143V5.625C12.2143 3.89844 10.7759 2.5 9 2.5C7.22411 2.5 5.78571 3.89844 5.78571 5.625ZM3.21429 7.5V5.625C3.21429 2.51953 5.8058 0 9 0C12.1942 0 14.7857 2.51953 14.7857 5.625V7.5H15.4286C16.8469 7.5 18 8.62109 18 10V17.5C18 18.8789 16.8469 20 15.4286 20H2.57143C1.15313 20 0 18.8789 0 17.5V10C0 8.62109 1.15313 7.5 2.57143 7.5H3.21429Z"
        fill={fill}
        fillOpacity={fillOpacity}
      />
    </svg>
  );
};
