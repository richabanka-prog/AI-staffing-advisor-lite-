#!/usr/bin/env bash

set -x

source ../repo.cfg

export RAND=$(date +%s)

remove_previous_containers () {
  echo "Removing previous containers"
  containers=($(docker container ls -a --format "{{.Names}}" | grep "tests-fe-unified-analytics-${PROJECT}"))
  for i in "${containers[@]}"
  do
    echo "Removing $i"
    docker rm -f $i
  done
}

remove_previous_networks () {
  echo "Removing previous networks"
  networks=($(docker network ls --format "{{.Name}}" | grep "tests-fe-unified-analytics-${PROJECT}"))
  for i in "${networks[@]}"
  do
    echo "Removing $i"
    docker network rm $i
  done
}

create_network () {
  echo "Create network"
  docker network create tests-fe-unified-analytics-${PROJECT}-${RAND}
}

# use this when running extra containers required for tests such as database, localstack, etc
wait_for_container_to_be_up () {
  echo "Wait for container"
  until [[ "$(docker inspect -f '{{.State.Running}}' $1)" = "true" ]]; do
      echo .
      sleep 1;
  done;
}

exit_on_container_failure () {
  if [ $? -ne 0 ]; then
      cleanup
      exit 3
  fi
}

cleanup () {
  echo "Cleaning up"
  docker network rm tests-fe-unified-analytics-${PROJECT}-${RAND} || echo "error removing network"
}

run_tests () {
  docker build -t tests-fe-unified-analytics-"${PROJECT}"-"${RAND}" -f Dockerfile.ci .

  docker run \
   --rm \
   --name tests-fe-unified-analytics-"${PROJECT}"-"${RAND}" \
   --net=tests-fe-unified-analytics-${PROJECT}-${RAND} \
   --mount source="${PROJECT}-test-coverage",target=/test-coverage \
   -v /var/run/docker.sock:/var/run/docker.sock \
   tests-fe-unified-analytics-"${PROJECT}"-"${RAND}"

   exit_on_container_failure
}

# comment them out if you want only one instance of test to run at a time
#remove_previous_containers
#remove_previous_networks

create_network
run_tests
cleanup
