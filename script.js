const shareLink = document.querySelector("#share-link");

if (shareLink && window.location.protocol.startsWith("http")) {
  const message = `Conoce las propuestas de Lucas Jaramillo Areiza para la Presidencia 2027 de la Rama Estudiantil IEEE Universidad Distrital: ${window.location.href}`;
  shareLink.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
}
