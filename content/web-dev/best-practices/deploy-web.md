---
title: Deploy Website
---

Your site works on your laptop. To let the rest of the world see it, you need a web server set up to serve it.

## Server

A **server** is a computer or program that answers requests from others, called **clients**, over a network.

For websites you need web server software. These are the names you'll meet:

1. [Apache HTTP Server](https://httpd.apache.org/): the long-time classic. Open source, runs on Linux, other Unix systems and Windows.
2. [Nginx](https://nginx.org/): fast web server and reverse proxy, often used to spread traffic across several servers.
3. Microsoft IIS: Microsoft's server for Windows, common with ASP.NET.
4. [Lighttpd](https://www.lighttpd.net/): small and quick, handy for static files.
5. Node.js: a JavaScript runtime you can write your server in, so one language covers both ends.
6. Google Web Server (GWS): Google's own, not something you can install.
7. Apache Tomcat: runs Java web applications (a "servlet container").
8. [Caddy](https://caddyserver.com/): open source, written in Go, with automatic HTTPS.

## Set up your own web server

You'll need a machine first, local or remote, with an operating system such as Linux (Debian, Ubuntu Server, Fedora Server), FreeBSD or Windows Server. Then:

1. **Choose the software.** Nginx, Apache and Caddy are good open-source picks.
2. **Install it**, usually with your package manager (`apt`, `dnf`).
3. **Set up the machine**: IP address, firewall rules, network.
4. **Configure the web server**: virtual hosts (one per site), certificates and redirects.
5. **Upload your files** with SFTP, rsync or Git.
6. **Point your domain** at the server in your DNS provider's settings.
7. **Secure it**: HTTPS, firewall, regular updates.
8. **Test and monitor**: open the site in a browser, then keep an eye on logs and uptime.

The exact commands depend on your system and software, so follow their official docs.

## Use a web hosting service

Don't want to look after a machine? With hosting, the server is already set up and you can skip to uploading your files. You can pick shared, VPS, cloud or dedicated hosting, depending on your needs and budget. (A VPS still needs you to set up the software.)

- For version control system (with Git): [GitHub](https://github.com/), [GitLab](https://about.gitlab.com/), [Bitbucket](https://bitbucket.com/)
- Platform web service: [Amazon Web Service (AWS)](https://aws.amazon.com/), [Google Cloud](https://cloud.google.com/)

### Static site hosting

If your site has no database or server code, several platforms offer free tiers with a default domain.

- [Cloudflare Pages](https://pages.cloudflare.com/)
- [Codeberg Pages](https://codeberg.page/)
- [DeployHQ](https://www.deployhq.com/)
- [Fly.io](https://fly.io/)
- [GitHub Pages](https://pages.github.com/)
- [GitLab Pages](https://docs.gitlab.com/ee/user/project/pages/)
- [harp JS](https://harpjs.com/)
- [Netlify](https://app.netlify.com/signup)
- [Surge](https://surge.sh/)
- [Tiiny](https://tiiny.host/)

## Where it runs

Your server always runs on real hardware somewhere, but you may only see a virtual layer on top of it.

- Real hardware machine: CPU, GPU

- OS-level virtualization: [Docker](https://www.docker.com/), [Kubernetes](https://kubernetes.io/), [Podman.io](https://podman.io/), [Crane](https://github.com/InfuseAI/crane)

- Virtual Machine: [Virtualbox](https://www.virtualbox.org/), [VMWare](https://www.vmware.com/), [Qemu](https://www.qemu.org/), [Linux KVM](https://www.linux-kvm.org/page/Main_Page), [Virt Manager](https://virt-manager.org/)

## References

- [SSG Deploy - Interneto](https://raindrop.io/Interneto/ssg-deploy-20160335/)
