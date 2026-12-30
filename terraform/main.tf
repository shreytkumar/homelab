terraform {
  required_providers {
    proxmox = {
      source = "bpg/proxmox"
    }
  }
}

variable "proxmox_endpoint" {
  type = string
}

provider "proxmox" {
  endpoint = var.proxmox_endpoint
  insecure = true # self-signed certificate on a home network
}

resource "proxmox_virtual_environment_vm" "tf_test" {
  name      = "tf-test"
  node_name = "brain"
  started   = false

  cpu {
    cores = 1
  }

  memory {
    dedicated = 1024
  }

  disk {
    datastore_id = "local-lvm"
    interface    = "scsi0"
    size         = 8
  }

  network_device {
    bridge = "vmbr0"
  }
}
