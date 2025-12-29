export const onTrackMixPanelEvent = (eventName, eventProps) => {
  console.log('eventName, eventProps', eventName, eventProps)
  const eventData = {
    type: "trackMixPanelEvent",
    eventName,
    eventProps
  };
  window.parent.parent.postMessage(eventData, "*");
};