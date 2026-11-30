const destination = new URL('https://monitorimi-handikos.github.io/');
if (location.hash) destination.hash = location.hash;
location.replace(destination.href);
